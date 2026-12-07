import { featured, fieldwork, topics } from "@/content/site";
import { B, L } from "./L";
import { Pic } from "./Pic";

export function Fieldwork() {
  return (
    <section id="work" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
        <h2 className="display max-w-[20ch] text-3xl font-bold sm:text-4xl lg:text-5xl">
          <L en="Out in the constituency" ta="தொகுதியில் களப்பணி" />
        </h2>
        <p className="measure mt-4 text-ink-2">
          <L
            en="What has been taken up since the 2026 election, in his own posts from the field."
            ta="2026 தேர்தலுக்குப் பிறகு களத்தில் மேற்கொண்ட பணிகள், அவரது பதிவுகளிலிருந்து."
          />
        </p>

        {/* Featured: the clearest outcome on record */}
        <article className="mt-10 grid overflow-hidden rounded-[var(--radius-ui)] bg-saffron-wash lg:mt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-full">
            <Pic p={featured.photo} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-5 pt-16 text-white sm:p-8 sm:pt-20">
              <p className="display tnum text-5xl font-bold sm:text-7xl">{featured.figure}</p>
              <p className="mt-1 font-semibold">
                <B t={featured.figureUnit} />
              </p>
            </div>
          </div>
          <div className="p-5 sm:p-10">
            <p className="text-sm font-semibold text-saffron-strong">
              <B t={topics.welfare} />
              <span className="mx-2 opacity-50" aria-hidden>
                /
              </span>
              <B t={featured.place} />
            </p>
            <h3 className="display mt-3 text-2xl font-semibold sm:text-3xl">
              <B t={featured.title} />
            </h3>
            <p className="measure mt-4 text-ink-2">
              <B t={featured.body} />
            </p>
          </div>
        </article>

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:gap-8 xl:grid-cols-3">
          {fieldwork.map((f) => (
            <li
              key={f.id}
              className="flex flex-col overflow-hidden rounded-[var(--radius-ui)] border border-line bg-white"
            >
              {f.photo ? (
                <div className="relative aspect-[16/10] bg-bg-2">
                  <Pic
                    p={f.photo}
                    fill
                    sizes="(min-width: 1280px) 30vw, (min-width: 640px) 46vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="h-1.5 bg-flag-green" aria-hidden />
              )}
              <div className="flex flex-1 flex-col p-5">
                <p className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 text-sm">
                  <span className="font-semibold text-accent">
                    <B t={topics[f.topic]} />
                  </span>
                  <span className="text-ink-3">
                    <B t={f.place} />
                  </span>
                </p>
                <h3 className="display mt-2.5 text-xl font-semibold sm:text-[1.35rem]">
                  <B t={f.title} />
                </h3>
                <p className="mt-2.5 text-[0.98rem] text-ink-2">
                  <B t={f.body} />
                </p>
                {f.photo && (
                  <p className="mt-auto pt-4 text-xs text-ink-3">
                    <B t={f.photo.alt} />
                  </p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
