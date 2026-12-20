"use client";

import { createContext, useCallback, useContext, useSyncExternalStore } from "react";
import {
  AUTH_EVENT,
  authenticateUser,
  getCurrentUser,
  isAuthSkipped,
  logoutUser,
  registerUser,
  setAuthSkipped,
} from "@/lib/auth";

const AuthContext = createContext({
  user: null,
  skipped: false,
  isLoaded: false,
  signup: async () => ({ ok: false }),
  login: async () => ({ ok: false }),
  logout: () => {},
  skipAuth: () => {},
});

function subscribeAuth(callback) {
  window.addEventListener(AUTH_EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(AUTH_EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

let cachedRawUser = null;
let cachedParsedUser = null;

function getUserSnapshot() {
  const user = getCurrentUser();
  const raw = user ? JSON.stringify(user) : "";
  if (raw !== cachedRawUser) {
    cachedRawUser = raw;
    cachedParsedUser = user;
  }
  return cachedParsedUser;
}

function getSkippedSnapshot() {
  return isAuthSkipped();
}

function getServerUserSnapshot() {
  return null;
}

function getServerSkippedSnapshot() {
  return false;
}

function getClientLoadedSnapshot() {
  return true;
}

function getServerLoadedSnapshot() {
  return false;
}

export function AuthProvider({ children }) {
  const user = useSyncExternalStore(
    subscribeAuth,
    getUserSnapshot,
    getServerUserSnapshot
  );
  const skipped = useSyncExternalStore(
    subscribeAuth,
    getSkippedSnapshot,
    getServerSkippedSnapshot
  );
  const isLoaded = useSyncExternalStore(
    subscribeAuth,
    getClientLoadedSnapshot,
    getServerLoadedSnapshot
  );

  const signup = useCallback(async (payload) => {
    return registerUser(payload);
  }, []);

  const login = useCallback(async (payload) => {
    return authenticateUser(payload);
  }, []);

  const logout = useCallback(() => {
    logoutUser();
  }, []);

  const skipAuth = useCallback(() => {
    setAuthSkipped();
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, skipped, isLoaded, signup, login, logout, skipAuth }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
