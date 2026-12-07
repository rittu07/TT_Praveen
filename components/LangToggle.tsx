"use client";

import { useEffect } from "react";
import { setLang, syncAlts, useLang } from "./lang";

export function LangToggle() {
  const lang = useLang();
  useEffect(() => syncAlts(lang), [lang]);
  const options = [
    { value: "ta", label: "தமிழ்", short: "தமிழ்" },
    { value: "en", label: "English", short: "EN" },
  ] as const;

  return (
    <div
      role="group"
      aria-label="Language / மொழி"
      className="relative grid grid-cols-2 rounded-full border border-line bg-surface p-0.5 text-sm"
    >
      <span
        aria-hidden
        className="absolute inset-y-0.5 left-0.5 w-[calc(50%-2px)] rounded-full bg-ink transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)]"
        style={{ transform: lang === "en" ? "translateX(100%)" : "translateX(0)" }}
      />
      {options.map((o) => (
        <button
          key={o.value}
          type="button"
          lang={o.value}
          aria-pressed={lang === o.value}
          onClick={() => setLang(o.value)}
          className={`relative z-10 min-h-10 rounded-full px-3 font-medium transition-colors duration-200 ${
            lang === o.value ? "text-bg" : "text-ink-2 hover:text-ink"
          }`}
        >
          <span className="min-[380px]:hidden" aria-hidden>
            {o.short}
          </span>
          <span className="max-[379px]:sr-only">{o.label}</span>
        </button>
      ))}
    </div>
  );
}
