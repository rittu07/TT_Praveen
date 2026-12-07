"use client";

import { useEffect, useRef, useState } from "react";
import { L } from "./L";

type Item = { href: string; en: string; ta: string };

/**
 * Phone/tablet section menu. Highlights the section being read and keeps that chip in view,
 * so a resident always knows where they are on a long page.
 */
export function SectionChips({ items }: { items: Item[] }) {
  const [active, setActive] = useState<string | null>(null);
  const listRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const sections = items
      .map((i) => document.querySelector<HTMLElement>(i.href))
      .filter((s): s is HTMLElement => !!s);
    // A section counts as "current" once it crosses a line about a third down the screen.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(`#${e.target.id}`);
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, [items]);

  useEffect(() => {
    if (!active || !listRef.current) return;
    const chip = listRef.current.querySelector<HTMLElement>(`a[href="${active}"]`);
    const list = listRef.current;
    if (chip) list.scrollTo({ left: chip.offsetLeft - 12, behavior: "smooth" });
  }, [active]);

  return (
    <nav aria-label="Sections" className="border-t border-line xl:hidden">
      <ul
        ref={listRef}
        className="mx-auto flex max-w-7xl gap-1.5 overflow-x-auto px-3 py-1.5 [scrollbar-width:none] sm:px-5 lg:px-7 [&::-webkit-scrollbar]:hidden"
      >
        {items.map((n) => {
          const on = active === n.href;
          return (
            <li key={n.href} className="shrink-0">
              <a
                href={n.href}
                aria-current={on ? "location" : undefined}
                className={`inline-flex min-h-9 items-center rounded-full px-3 text-[0.9rem] no-underline transition-colors duration-200 ${
                  on ? "bg-flag-green font-semibold text-white" : "text-ink-2 active:bg-saffron-wash"
                }`}
              >
                <L en={n.en} ta={n.ta} />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
