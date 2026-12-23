"use client";

import { useEffect } from "react";

const PREFIX = "mq_admin_draft:";

export function readSessionDraft<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(`${PREFIX}${key}`);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

export function writeSessionDraft<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.setItem(`${PREFIX}${key}`, JSON.stringify(value));
  } catch {
    // Ignore quota/private-mode storage errors silently
  }
}

export function clearSessionDraft(key: string): void {
  if (typeof window === "undefined") return;
  try {
    window.sessionStorage.removeItem(`${PREFIX}${key}`);
  } catch {
    // Ignore storage errors silently
  }
}

export function useBeforeUnloadGuard(isDirty: boolean) {
  useEffect(() => {
    if (!isDirty) {
      delete document.documentElement.dataset.adminDirty;
      return;
    }
    document.documentElement.dataset.adminDirty = "true";
    const handler = (event: BeforeUnloadEvent) => {
      event.preventDefault();
      event.returnValue = "";
    };
    window.addEventListener("beforeunload", handler);
    return () => {
      window.removeEventListener("beforeunload", handler);
      delete document.documentElement.dataset.adminDirty;
    };
  }, [isDirty]);
}

export function focusFieldById(elementId: string) {
  if (typeof document === "undefined") return;
  const el = document.getElementById(elementId);
  if (!el) return;
  el.scrollIntoView({ behavior: "smooth", block: "center" });
  if (
    el instanceof HTMLInputElement ||
    el instanceof HTMLTextAreaElement ||
    el instanceof HTMLSelectElement ||
    el instanceof HTMLButtonElement
  ) {
    el.focus({ preventScroll: true });
  }
}
