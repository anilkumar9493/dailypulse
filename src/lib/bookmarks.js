const STORAGE_KEY = "dailypulse_bookmarks_v1";
export const BOOKMARKS_EVENT = "dailypulse:bookmarks-changed";

function canUseStorage() {
  return typeof window !== "undefined" && typeof window.localStorage !== "undefined";
}

function notifyChange() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(BOOKMARKS_EVENT));
  }
}

export function getBookmarks() {
  if (!canUseStorage()) return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isBookmarked(id) {
  if (!id) return false;
  return getBookmarks().some((item) => item.id === id);
}

export function saveBookmark(article) {
  if (!canUseStorage() || !article?.id) return [];
  const current = getBookmarks();
  if (current.some((item) => item.id === article.id)) {
    return current;
  }
  const updated = [article, ...current];
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  notifyChange();
  return updated;
}

export function removeBookmark(id) {
  if (!canUseStorage()) return [];
  const updated = getBookmarks().filter((item) => item.id !== id);
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  notifyChange();
  return updated;
}

export function clearBookmarks() {
  if (!canUseStorage()) return [];
  window.localStorage.removeItem(STORAGE_KEY);
  notifyChange();
  return [];
}
