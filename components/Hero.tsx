import { ArrowDown, ArrowRight } from "@phosphor-icons/react/dist/ssr";
import { featured, photos, profile, promise } from "@/content/site";
import { B, L } from "./L";
import { Pic } from "./Pic";

const facts = [
  { en: "Indian National Congress", ta: "இந்திய தேசிய காங்கிரஸ்" },
  { en: "Constituency 233", ta: "தொகுதி 233" },
  { en: "Kanniyakumari district", ta: "கன்னியாகுமரி மாவட்டம்" },
  { en: "Elected 2026", ta: "2026-ல் தேர்வு" },
];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 pb-10 sm:px-6 lg:pb-0 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:px-8 lg:pt-0">
        <div className="hero-in order-2 lg:order-none lg:py-20">
          <p className="inline-flex items-start gap-2 rounded-2xl bg-saffron-wash px-3 py-1.5 text-[0.9rem] sm:items-center sm:rounded-full sm:text-[0.95rem] font-medium text-ink">
            <span className="mt-2 size-2 shrink-0 rounded-full bg-saffron sm:mt-0" aria-hidden />
            <B t={profile.role} />
          </p>

          <h1 className="display mt-6 max-w-[16ch] text-[2.4rem] font-bold sm:text-5xl lg:text-[3.7rem] [html[data-lang=ta]_&]:max-w-[14ch] [html[data-lang=ta]_&]:text-[2rem] sm:[html[data-lang=ta]_&]:text-[2.6rem] lg:[html[data-lang=ta]_&]:text-[3.1rem]">
            <span className="text-saffron" aria-hidden>
              “
            </span>
            <span lang="ta" className="l-ta">
              {promise.ta}
            </span>
            <span lang="en" className="l-en">
              {promise.en}
            </span>
            <span className="text-flag-green" aria-hidden>
              ”
            </span>
          </h1>

          <p className="measure mt-6 text-lg text-ink-2">
            <L
              en={
                <>
                  <strong className="font-semibold text-ink">Dr. T. T. Praveen</strong>, Indian National Congress. Tell his
                  office what needs fixing in your area.
                </>
              }
              ta={
                <>
                  <strong className="font-semibold text-ink">டாக்டர் T. T. பிரவீன்</strong>, இந்திய தேசிய காங்கிரஸ். உங்கள்
                  பகுதியில் சரிசெய்ய வேண்டியதை அலுவலகத்திடம் தெரிவியுங்கள்.
                </>
              }
            />
          </p>

          <div className="mt-8 grid gap-3 sm:flex sm:flex-wrap sm:items-center">
            <a
              id="hero-cta"
              href="#request"
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-accent px-6 font-semibold text-accent-ink no-underline shadow-[0_10px_24px_-10px_rgb(15_122_51/0.6)] transition-[background-color,transform] hover:bg-accent-strong active:scale-[0.98]"
            >
              <L en="Raise a request" ta="கோரிக்கை அனுப்ப" />
            </a>
            <a
              href="#work"
              className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-saffron px-5 font-semibold text-ink no-underline transition-[background-color,transform] duration-150 ease-out hover:bg-saffron-wash active:scale-[0.97]"
            >
              <L en="See the work" ta="களப்பணிகள்" />
              <ArrowDown size={18} weight="bold" className="transition-transform group-hover:translate-y-0.5" aria-hidden />
            </a>
          </div>

          {/* Proof beside the promise: the clearest delivered outcome on record. */}
          <a
            href="#work"
            className="group mt-8 flex max-w-md items-center gap-4 rounded-[var(--radius-ui)] border-l-4 border-flag-green bg-accent-wash py-3 pl-4 pr-3 no-underline transition-colors hover:bg-[#d6ebdb]"
          >
            <span className="display tnum shrink-0 text-3xl font-bold text-accent-strong">{featured.figure}</span>
            <span className="min-w-0 text-[0.95rem] leading-snug text-ink">
              <L
                en={<>lakh compensation handed to an elephant-attack victim&apos;s family at Vattapparai</>}
                ta={<>லட்சம் இழப்பீடு, வட்டப்பாறையில் யானை தாக்குதலில் உயிரிழந்தவரின் குடும்பத்துக்கு வழங்கப்பட்டது</>}
              />
            </span>
            <ArrowRight size={18} weight="bold" className="shrink-0 text-accent transition-transform group-hover:translate-x-0.5" aria-hidden />
          </a>
        </div>

        {/* The flag, with the portrait standing where the symbol sits. */}
        <figure className="hero-in-late relative order-1 -mx-4 lg:order-none sm:-mx-6 lg:mx-0 lg:-mr-8 lg:self-stretch xl:mr-[calc((80rem-100vw)/2-2rem)]">
          <div className="flag-bands flex h-full min-h-[340px] items-center justify-center px-6 py-7 sm:min-h-[520px] lg:min-h-[640px] lg:rounded-bl-[2.5rem]">
            <div className="relative w-[min(64%,400px)] overflow-hidden rounded-[var(--radius-ui)] bg-white p-2 shadow-[0_30px_60px_-25px_rgb(var(--shadow)/0.55)]">
              <div className="relative aspect-[10/11] overflow-hidden rounded-[6px]">
                <Pic p={photos.hero} fill priority sizes="(min-width: 1024px) 400px, 64vw" className="object-cover object-[35%_center]" />
              </div>
              <figcaption className="flex items-baseline justify-between gap-3 px-1.5 pb-0.5 pt-2.5 text-sm">
                <span className="whitespace-nowrap font-semibold text-ink">
                  <B t={profile.name} />
                </span>
                <span className="hidden text-ink-3 sm:inline">
                  <L en="Vilavancode" ta="விளவங்கோடு" />
                </span>
              </figcaption>
            </div>
          </div>
        </figure>
      </div>

      <div className="bg-flag-green text-white">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-4 gap-y-2 px-4 py-4 sm:flex sm:flex-wrap sm:items-center sm:gap-x-8 text-[0.95rem] font-medium sm:px-6 lg:px-8">
          {facts.map((f, i) => (
            <li key={i} className="flex items-center gap-8 text-[0.9rem] sm:text-[0.95rem]">
              {i > 0 && <span className="hidden size-1.5 rounded-full bg-saffron sm:block" aria-hidden />}
              <L en={f.en} ta={f.ta} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
