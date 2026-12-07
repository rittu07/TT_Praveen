import { journey, photos, type Milestone, type Photo } from "@/content/site";
import { B, L } from "./L";
import { Pic } from "./Pic";

const chapters: { key: Milestone["chapter"]; en: string; ta: string; photo?: Photo }[] = [
  { key: "early", en: "Early years", ta: "தொடக்க காலம்" },
  { key: "diocese", en: "Diocese", ta: "பேராயப் பணி", photo: photos.diocese },
  { key: "politics", en: "Public office", ta: "மக்கள் பணி", photo: photos.nomination },
];

export function Journey() {
  return (
    <section id="journey" className="border-b border-line">
      <div className="mx-auto grid max-w-7xl grid-cols-[minmax(0,1fr)] gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] lg:gap-20 lg:px-8 lg:py-24">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="display text-3xl font-bold [overflow-wrap:break-word] sm:text-4xl lg:text-5xl [html[data-lang=ta]_&]:text-[1.65rem] sm:[html[data-lang=ta]_&]:text-4xl lg:[html[data-lang=ta]_&]:text-[2.6rem]">
            <L en="From Vilavancode, for Vilavancode" ta="விளவங்கோட்டிலிருந்து, விளவங்கோட்டுக்காக" />
          </h2>
          <p className="measure mt-5 text-ink-2">
            <L
              en="Before politics he spent years running the administration of the CSI South Kerala Diocese, whose community stretches across the Kanniyakumari and southern Kerala border. That work, in housing, schools and community welfare, is where his public life began."
              ta="அரசியலுக்கு முன், கன்னியாகுமரி, தென் கேரள எல்லை முழுவதும் பரவிய CSI தென் கேரள பேராயத்தின் நிர்வாகத்தை பல ஆண்டுகள் நடத்தினார். வீட்டுவசதி, பள்ளிகள், சமூக நலன் என அந்தப் பணியிலிருந்தே அவரது பொது வாழ்க்கை தொடங்கியது."
            />
          </p>
        </div>

        <div>
          {chapters.map((c) => (
            <div key={c.key} className="mb-10 last:mb-0">
              <h3 className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
                <span className="size-2 rounded-full bg-saffron" aria-hidden />
                <L en={c.en} ta={c.ta} />
              </h3>
              <ol className="mt-3">
                {journey
                  .filter((m) => m.chapter === c.key)
                  .map((m, i) => (
                    <li
                      key={i}
                      className="grid gap-1 border-t border-line py-4 sm:grid-cols-[8rem_1fr] sm:gap-6 sm:py-5"
                    >
                      <p className="tnum pt-0.5 text-sm font-semibold text-saffron-strong sm:text-ink-2">
                        <B t={m.when} />
                      </p>
                      <div>
                        <p className="display text-lg font-semibold sm:text-xl">
                          <B t={m.title} />
                        </p>
                        {m.body && (
                          <p className="mt-1.5 text-[0.98rem] text-ink-2">
                            <B t={m.body} />
                          </p>
                        )}
                      </div>
                    </li>
                  ))}
              </ol>
              {c.photo && (
                <figure className="mt-2">
                  <Pic p={c.photo} sizes="(min-width: 1024px) 50vw, 92vw" className="h-auto w-full rounded-[var(--radius-ui)]" />
                  <figcaption className="mt-2 text-sm text-ink-3">
                    <B t={c.photo.alt} />
                  </figcaption>
                </figure>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
