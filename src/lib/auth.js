const USERS_KEY = "dailypulse_users_v1";
const SESSION_KEY = "dailypulse_session_v1";
const SKIPPED_KEY = "dailypulse_auth_skipped_v1";
export const AUTH_EVENT = "dailypulse:auth-changed";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MOBILE_REGEX = /^[6-9]\d{9}$/;

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function notifyAuthChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(AUTH_EVENT));
  }
}

export function normalizeIdentifier(rawValue) {
  const value = String(rawValue || "").trim();
  if (!value) return "";
  if (value.includes("@")) {
    return value.toLowerCase();
  }
  const digits = value.replace(/[\s\-()]/g, "");
  if (digits.startsWith("+91") && digits.length === 13) {
    return digits.slice(3);
  }
  if (digits.startsWith("91") && digits.length === 12) {
    return digits.slice(2);
  }
  return digits;
}

export function detectIdentifierType(rawValue) {
  const normalized = normalizeIdentifier(rawValue);
  if (!normalized) return null;
  if (EMAIL_REGEX.test(normalized)) return "email";
  if (MOBILE_REGEX.test(normalized)) return "mobile";
  return null;
}

export function getPasswordChecks(password) {
  const value = String(password || "");
  return {
    minLength: value.length >= 12,
    goodLength: value.length >= 16,
    mixedCase: /[A-Z]/.test(value) && /[a-z]/.test(value),
    hasNumber: /\d/.test(value),
    hasSymbol: /[^A-Za-z0-9]/.test(value),
  };
}

export function getPasswordStrength(password) {
  const value = String(password || "");
  if (!value) return { score: 0, labelKey: "" };
  const checks = getPasswordChecks(value);
  let score = 0;
  if (checks.minLength) score += 1;
  if (checks.goodLength) score += 1;
  if (checks.mixedCase) score += 1;
  if (checks.hasNumber) score += 1;
  if (checks.hasSymbol) score += 1;

  if (score <= 2) return { score: 1, labelKey: "auth.strengthWeak" };
  if (score <= 3) return { score: 2, labelKey: "auth.strengthFair" };
  if (score === 4) return { score: 3, labelKey: "auth.strengthGood" };
  return { score: 4, labelKey: "auth.strengthStrong" };
}

async function hashPassword(password) {
  const input = `dailypulse:${password}`;
  if (typeof window !== "undefined" && window.crypto?.subtle) {
    const encoded = new TextEncoder().encode(input);
    const buffer = await window.crypto.subtle.digest("SHA-256", encoded);
    return Array.from(new Uint8Array(buffer))
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }
  let hash = 0;
  for (let i = 0; i < input.length; i += 1) {
    hash = (hash << 5) - hash + input.charCodeAt(i);
    hash |= 0;
  }
  return `dp_${Math.abs(hash).toString(16)}`;
}

function readUsers() {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeUsers(users) {
  if (!canUseStorage()) return;
  window.localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function toPublicUser(record) {
  if (!record) return null;
  return {
    id: record.id,
    identifier: record.identifier,
    type: record.type,
    createdAt: record.createdAt,
  };
}

export function getCurrentUser() {
  if (!canUseStorage()) return null;
  try {
    const raw =
      window.localStorage.getItem(SESSION_KEY) ||
      window.sessionStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return parsed?.identifier ? parsed : null;
  } catch {
    return null;
  }
}

function saveSession(publicUser, remember = true) {
  if (!canUseStorage()) return;
  const serialized = JSON.stringify(publicUser);
  window.localStorage.removeItem(SESSION_KEY);
  window.sessionStorage.removeItem(SESSION_KEY);
  if (remember) {
    window.localStorage.setItem(SESSION_KEY, serialized);
  } else {
    window.sessionStorage.setItem(SESSION_KEY, serialized);
  }
  window.localStorage.removeItem(SKIPPED_KEY);
  notifyAuthChange();
}

export async function registerUser({ identifier, password }) {
  const normalized = normalizeIdentifier(identifier);
  const type = detectIdentifierType(normalized);
  if (!type) {
    return { ok: false, errorKey: "auth.errorInvalidIdentifier" };
  }
  if (!password || password.length < 12) {
    return { ok: false, errorKey: "auth.errorPasswordLength" };
  }

  const users = readUsers();
  if (users.some((item) => item.identifier === normalized)) {
    return { ok: false, errorKey: "auth.errorAlreadyExists" };
  }

  const passwordHash = await hashPassword(password);
  const record = {
    id: `u_${Date.now().toString(36)}`,
    identifier: normalized,
    type,
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  writeUsers([record, ...users]);
  const publicUser = toPublicUser(record);
  saveSession(publicUser, true);
  return { ok: true, user: publicUser };
}

export async function authenticateUser({ identifier, password, remember = true }) {
  const normalized = normalizeIdentifier(identifier);
  const type = detectIdentifierType(normalized);
  if (!type) {
    return { ok: false, errorKey: "auth.errorInvalidIdentifier" };
  }
  if (!password) {
    return { ok: false, errorKey: "auth.errorPasswordRequired" };
  }

  const users = readUsers();
  const matched = users.find((item) => item.identifier === normalized);
  if (!matched) {
    return { ok: false, errorKey: "auth.errorAccountNotFound" };
  }

  const passwordHash = await hashPassword(password);
  if (matched.passwordHash !== passwordHash) {
    return { ok: false, errorKey: "auth.errorInvalidCredentials" };
  }

  const publicUser = toPublicUser(matched);
  saveSession(publicUser, remember);
  return { ok: true, user: publicUser };
}

export function logoutUser() {
  if (!canUseStorage()) return;
  window.localStorage.removeItem(SESSION_KEY);
  window.sessionStorage.removeItem(SESSION_KEY);
  notifyAuthChange();
}

export function setAuthSkipped() {
  if (!canUseStorage()) return;
  window.localStorage.setItem(SKIPPED_KEY, "true");
  notifyAuthChange();
}

export function isAuthSkipped() {
  if (!canUseStorage()) return false;
  return window.localStorage.getItem(SKIPPED_KEY) === "true";
}

export function formatUserLabel(user) {
  if (!user?.identifier) return "";
  if (user.type === "mobile" && user.identifier.length === 10) {
    return `+91 ${user.identifier.slice(0, 5)} ${user.identifier.slice(5)}`;
  }
  return user.identifier;
}
