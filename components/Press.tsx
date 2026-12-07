import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { photos, press } from "@/content/site";
import { B, L } from "./L";
import { Pic } from "./Pic";

const langLabel = { en: "English", ta: "தமிழ்", ml: "മലയാളം" } as const;

export function Press() {
  return (
    <section id="press" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <h2 className="display text-3xl font-bold sm:text-4xl lg:text-5xl">
              <L en="In the news" ta="செய்திகளில்" />
            </h2>
            <figure className="mt-8">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[var(--radius-ui)] lg:aspect-[4/3]">
                <Pic p={photos.press} fill sizes="(min-width: 1024px) 36vw, 92vw" className="object-cover" />
              </div>
              <figcaption className="mt-2 text-sm text-ink-3">
                <B t={photos.press.alt} />
              </figcaption>
            </figure>
          </div>

        <ul className="grid content-start">
          {press.map((p) => (
            <li key={p.url} className="border-t border-line last:border-b">
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group grid min-h-16 grid-cols-[1fr_auto] items-start gap-4 py-4 no-underline sm:py-5"
              >
                <span>
                  <span className="flex items-baseline gap-3">
                    <span className="display text-xl font-semibold text-ink transition-colors group-hover:text-saffron-strong">
                      {p.outlet}
                    </span>
                    <span className="text-xs text-ink-3">{langLabel[p.lang]}</span>
                  </span>
                  <span className="mt-1 block text-ink-2">
                    <B t={p.title} />
                  </span>
                </span>
                <ArrowUpRight
                  size={22}
                  className="mt-1 text-ink-3 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-saffron-strong"
                  aria-hidden
                />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        </div>
      </div>
    </section>
  );
}
