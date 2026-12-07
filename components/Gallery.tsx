import { gallery } from "@/content/site";
import { B, L } from "./L";
import { Pic } from "./Pic";

/**
 * Phones: one swipeable row with snap points, so twelve photos cost one screen of scrolling, not twelve.
 * Tablet and up: a masonry of columns that keeps each photo's own shape.
 */
export function Gallery() {
  return (
    <section id="people" className="bg-bg-2">
      <div className="mx-auto max-w-7xl py-14 sm:px-6 lg:px-8 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4 px-4 sm:px-0">
          <h2 className="display max-w-[18ch] text-3xl font-bold sm:text-4xl lg:text-5xl">
            <L en="Among the people" ta="மக்களோடு மக்களாக" />
          </h2>
          <p className="measure text-ink-2 md:max-w-[40ch]">
            <L
              en="Meetings, visits and blessings since the 2026 campaign."
              ta="2026 பிரச்சாரம் முதல் சந்திப்புகள், கூட்டங்கள், ஆசிகள்."
            />
          </p>
        </div>

        <ul
          className="mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-px-4 px-4 pb-4 [scrollbar-width:none] sm:mt-12 sm:block sm:columns-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:columns-3 [&::-webkit-scrollbar]:hidden"
          aria-label="Photos"
        >
          {gallery.map((p) => (
            <li key={p.src} className="w-[82%] shrink-0 snap-start sm:mb-4 sm:w-auto sm:break-inside-avoid">
              <figure className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-ui)] bg-white">
                <div className="relative aspect-[4/5] overflow-hidden sm:aspect-auto">
                  <Pic
                    p={p}
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 82vw"
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] sm:h-auto"
                  />
                </div>
                <figcaption className="flex flex-1 items-start gap-2.5 px-4 py-3 text-[0.95rem] leading-snug text-ink-2">
                  <span className="mt-1.5 h-3 w-1 shrink-0 rounded-full bg-saffron" aria-hidden />
                  <B t={p.alt} />
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <p className="px-4 text-sm text-ink-3 sm:hidden" aria-hidden>
          <L en="Swipe for more" ta="மேலும் பார்க்க நகர்த்துங்கள்" />
          <span className="ml-1">→</span>
        </p>
      </div>
    </section>
  );
}
