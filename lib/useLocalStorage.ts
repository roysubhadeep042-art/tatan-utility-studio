"use client";

import { useCallback, useSyncExternalStore } from "react";

const arrayCache = new Map<string, { raw: string | null; value: string[] }>();
const EMPTY_ARRAY: string[] = [];

function subscribe(listener: () => void) {
  const onStorage = () => listener();
  window.addEventListener("storage", onStorage);
  window.addEventListener("tatan:storage-sync", onStorage);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener("tatan:storage-sync", onStorage);
  };
}

export function notifyStorageSync() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("tatan:storage-sync"));
  }
}

export function useLocalStringArray(
  key: string,
): [string[], (updater: (prev: string[]) => string[]) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => {
      try {
        const raw = localStorage.getItem(key);
        const cached = arrayCache.get(key);
        if (cached && cached.raw === raw) return cached.value;
        const parsed = raw ? (JSON.parse(raw) as unknown) : [];
        const next = Array.isArray(parsed)
          ? parsed.filter((v): v is string => typeof v === "string")
          : EMPTY_ARRAY;
        arrayCache.set(key, { raw, value: next });
        return next;
      } catch {
        return EMPTY_ARRAY;
      }
    },
    () => EMPTY_ARRAY,
  );

  const setValue = useCallback(
    (updater: (prev: string[]) => string[]) => {
      try {
        const raw = localStorage.getItem(key);
        const parsed = raw ? (JSON.parse(raw) as unknown) : [];
        const current = Array.isArray(parsed)
          ? parsed.filter((v): v is string => typeof v === "string")
          : EMPTY_ARRAY;
        const next = updater(current);
        localStorage.setItem(key, JSON.stringify(next));
      } catch {
        // ignore
      }
      notifyStorageSync();
    },
    [key],
  );

  return [value, setValue];
}

export function useLocalString(
  key: string,
  fallback: string,
): [string, (next: string) => void] {
  const value = useSyncExternalStore(
    subscribe,
    () => {
      try {
        return localStorage.getItem(key) ?? fallback;
      } catch {
        return fallback;
      }
    },
    () => fallback,
  );

  const setValue = useCallback(
    (next: string) => {
      try {
        localStorage.setItem(key, next);
      } catch {
        // ignore
      }
      notifyStorageSync();
    },
    [key],
  );

  return [value, setValue];
}
