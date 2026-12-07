"use client";

import { useEffect, useState } from "react";
import { PaperPlaneTilt } from "@phosphor-icons/react";
import { L } from "./L";

/**
 * Phones only: the one action residents come for, kept in thumb reach.
 * Steps aside while the hero button or the request form is on screen, so only one shows.
 */
export function ActionBar() {
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    // Hidden while another "Raise a request" is already in view: the hero button or the form.
    const targets = ["hero-cta", "request"]
      .map((id) => document.getElementById(id))
      .filter((t): t is HTMLElement => !!t);
    const visible = new Set<string>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) e.isIntersecting ? visible.add(e.target.id) : visible.delete(e.target.id);
        setHidden(visible.size > 0);
      },
      { threshold: 0.05 },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md transition-transform duration-250 ease-[cubic-bezier(0.32,0.72,0,1)] sm:hidden ${
        hidden ? "translate-y-full" : "translate-y-0"
      }`}
      aria-hidden={hidden}
    >
      <a
        href="#request"
        tabIndex={hidden ? -1 : 0}
        className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-accent font-semibold text-accent-ink no-underline transition-transform duration-150 ease-out active:scale-[0.97]"
      >
        <PaperPlaneTilt size={20} weight="fill" aria-hidden />
        <L en="Raise a request" ta="கோரிக்கை அனுப்ப" />
      </a>
    </div>
  );
}
