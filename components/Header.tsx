import { L } from "./L";
import { LangToggle } from "./LangToggle";
import { SectionChips } from "./SectionChips";

const nav = [
  { href: "#work", en: "Work", ta: "களப்பணி" },
  { href: "#people", en: "Photos", ta: "படங்கள்" },
  { href: "#priorities", en: "Priorities", ta: "முன்னுரிமைகள்" },
  { href: "#journey", en: "Journey", ta: "பயணம்" },
  { href: "#press", en: "Press", ta: "செய்திகள்" },
  { href: "#request", en: "Request", ta: "கோரிக்கை" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white/92 backdrop-blur-md">
      <div className="tricolour" aria-hidden />
      <div className="mx-auto flex h-14 max-w-7xl sm:h-16 items-center gap-3 px-4 sm:gap-4 sm:px-6 lg:px-8">
        <a href="#top" className="mr-auto flex min-w-0 items-center no-underline">
          <span className="flex min-w-0 flex-col leading-tight">
            <span className="display truncate text-lg font-semibold tracking-tight">
              <L en="T. T. Praveen" ta="T. T. பிரவீன்" />
            </span>
            <span className="truncate text-xs text-ink-3">
              <L en="MLA, Vilavancode" ta="ச.ம.உ., விளவங்கோடு" />
            </span>
          </span>
        </a>

        <nav aria-label="Main" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {nav.filter((n) => n.href !== "#request").map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  className="rounded-full px-3 py-2 text-[0.95rem] text-ink-2 no-underline transition-colors hover:bg-saffron-wash hover:text-ink"
                >
                  <L en={n.en} ta={n.ta} />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <LangToggle />

        <a
          href="#request"
          className="hidden min-h-10 items-center rounded-full bg-accent px-4 text-sm font-semibold text-accent-ink no-underline transition-[background-color,transform] hover:bg-accent-strong active:scale-[0.98] sm:inline-flex"
        >
          <L en="Raise a request" ta="கோரிக்கை அனுப்ப" />
        </a>
      </div>

      {/* Below xl: the sections as a swipeable row of chips under the bar. */}
      <SectionChips items={nav} />
    </header>
  );
}
