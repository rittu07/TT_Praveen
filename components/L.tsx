import type { ReactNode } from "react";
import type { Bi } from "@/content/site";

/**
 * Renders both languages; CSS on <html data-lang> shows one.
 * Keeps every section a Server Component and lets search engines see both texts.
 */
export function L({ en, ta }: { en: ReactNode; ta: ReactNode }) {
  return (
    <>
      <span lang="ta" className="l-ta">
        {ta}
      </span>
      <span lang="en" className="l-en">
        {en}
      </span>
    </>
  );
}

export function B({ t }: { t: Bi }) {
  return <L en={t.en} ta={t.ta} />;
}
