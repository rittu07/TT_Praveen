import { community, thanal } from "@/content/site";
import { B, L } from "./L";
import { ThanalHouses } from "./ThanalHouses";

export function Community() {
  return (
    <section id="community" className="bg-accent-wash">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <h2 className="display text-3xl font-bold sm:text-4xl lg:text-5xl">
              <L en="A place to rest their heads" ta="தலைசாய்க்க ஒரு இடம்" />
            </h2>
            <p className="measure mt-5 text-ink-2">
              <L
                en="Thanal is the CSI South Kerala Diocese's housing project for families without a home. As diocesan secretary, and now as MLA, he laid the foundation stone for the 13th of 18 planned houses in September 2026."
                ta="Thanal என்பது வீடற்ற குடும்பங்களுக்கான CSI தென் கேரள பேராயத்தின் வீட்டுவசதித் திட்டம். பேராயச் செயலாளராகவும் இப்போது சட்டமன்ற உறுப்பினராகவும், திட்டமிடப்பட்ட 18 வீடுகளில் 13-வது வீட்டுக்கு செப்டம்பர் 2026-ல் அடிக்கல் நாட்டினார்."
              />
            </p>
          </div>

          <figure>
            <ThanalHouses
              planned={thanal.planned}
              started={thanal.started}
              label={`Thanal housing: ${thanal.started} of ${thanal.planned} houses have had their foundation laid`}
            />
            <figcaption className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm text-ink-2">
              <span className="inline-flex items-center gap-2">
                <span className="inline-block size-3 rounded-[2px] bg-flag-green" aria-hidden />
                <span className="tnum">
                  <L en={`${thanal.started} foundations laid`} ta={`${thanal.started} வீடுகளுக்கு அடிக்கல்`} />
                </span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="inline-block size-3 rounded-[2px] border border-dashed border-ink-3" aria-hidden />
                <span className="tnum">
                  <L
                    en={`${thanal.planned - thanal.started} still to come`}
                    ta={`இன்னும் ${thanal.planned - thanal.started} வீடுகள்`}
                  />
                </span>
              </span>
            </figcaption>
          </figure>
        </div>

        <div className="mt-16 grid gap-10 border-t border-accent/20 pt-10 md:grid-cols-2 md:gap-16">
          {community.map((c, i) => (
            <div key={i}>
              <h3 className="display text-xl font-semibold sm:text-2xl">
                <B t={c.title} />
              </h3>
              <p className="measure mt-2 text-ink-2">
                <B t={c.body} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
