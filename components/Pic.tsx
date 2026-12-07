import Image from "next/image";
import { blur } from "@/content/blur";
import type { Photo } from "@/content/site";

/**
 * Every photo on the site goes through here: responsive sizes, a blurred preview while it loads
 * (phones on slow connections see colour immediately), and lazy loading unless marked priority.
 */
export function Pic({
  p,
  sizes,
  fill,
  priority,
  className = "",
}: {
  p: Photo;
  sizes: string;
  fill?: boolean;
  priority?: boolean;
  className?: string;
}) {
  const placeholder = blur[p.src];
  const common = {
    src: p.src,
    // Tamil is the default language; LangToggle swaps to English from the data attributes.
    alt: p.alt.ta,
    "data-alt-ta": p.alt.ta,
    "data-alt-en": p.alt.en,
    sizes,
    priority,
    quality: 75,
    className,
    ...(placeholder ? { placeholder: "blur" as const, blurDataURL: placeholder } : {}),
  };
  return fill ? <Image {...common} fill /> : <Image {...common} width={p.w} height={p.h} />;
}
