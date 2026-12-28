"use client";

import { useSyncExternalStore } from "react";

// All saved progress goes through this file.
const prefix = "prep:v1:software-engineer/30-day-course:";
const listeners = new Set<() => void>();

function read(key: string) {
  try {
    return localStorage.getItem(prefix + key) ?? "";
  } catch {
    return ""; // Storage can be blocked.
  }
}

export function save(key: string, value: string) {
  try {
    localStorage.setItem(prefix + key, value);
  } catch {
    return false;
  }
  listeners.forEach((listener) => listener());
  return true;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  window.addEventListener("storage", listener); // changes made in another tab
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function useStored(key: string) {
  return useSyncExternalStore(subscribe, () => read(key), () => "");
}

export function useDoneCount(keys: string[]) {
  return useSyncExternalStore(
    subscribe,
    () => keys.filter((key) => read(`done:${key}`) === "1").length,
    () => 0,
  );
}
