"use client";

import { useSyncExternalStore } from "react";

export type Lang = "ta" | "en";
const EVENT = "langchange";
export const STORAGE_KEY = "ttp-lang";

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  return () => window.removeEventListener(EVENT, cb);
}

function read(): Lang {
  return document.documentElement.dataset.lang === "en" ? "en" : "ta";
}

export function useLang(): Lang {
  return useSyncExternalStore(subscribe, read, () => "ta");
}

/** Photo descriptions follow the chosen language too (alt text can't be switched by CSS). */
export function syncAlts(lang: Lang = read()) {
  document.querySelectorAll<HTMLImageElement>("img[data-alt-ta]").forEach((img) => {
    img.alt = (lang === "ta" ? img.dataset.altTa : img.dataset.altEn) ?? img.alt;
  });
}

export function setLang(lang: Lang) {
  const root = document.documentElement;
  root.dataset.lang = lang;
  root.lang = lang;
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {}
  syncAlts(lang);
  window.dispatchEvent(new Event(EVENT));
}
