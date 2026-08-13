"use client";

import { useCallback, useSyncExternalStore } from "react";

const STORAGE_KEY = "immosparis:favoris";

type Listener = () => void;

const listeners = new Set<Listener>();
let cachedIds: string[] | null = null;

function readFromStorage(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function writeToStorage(ids: string[]) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    // localStorage unavailable (e.g. private browsing) — fail silently
  }
}

function subscribe(listener: Listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

// Reads lazily on first access on the client; safe to call during render
// because useSyncExternalStore is purpose-built to read external sources here.
function getSnapshot(): string[] {
  if (cachedIds === null) cachedIds = readFromStorage();
  return cachedIds;
}

// Server has no localStorage — always render with an empty favorites list,
// then the client snapshot takes over after hydration without a mismatch.
const SERVER_SNAPSHOT: string[] = [];

function getServerSnapshot(): string[] {
  return SERVER_SNAPSHOT;
}

function setIds(next: string[]) {
  cachedIds = next;
  writeToStorage(next);
  listeners.forEach((listener) => listener());
}

/**
 * Global, localStorage-backed favorites list. No React Context provider is
 * needed: this is a small module-level external store shared by every
 * component that calls useFavorites(), synchronized via useSyncExternalStore.
 */
export function useFavorites() {
  const ids = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const toggle = useCallback((id: string) => {
    const current = cachedIds ?? readFromStorage();
    const next = current.includes(id)
      ? current.filter((x) => x !== id)
      : [...current, id];
    setIds(next);
  }, []);

  const isFavorite = useCallback((id: string) => ids.includes(id), [ids]);

  return { ids, isFavorite, toggle, count: ids.length };
}

// Kept for backward compatibility with existing imports; favorites no longer
// require a Context provider since the store lives at module scope.
export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
