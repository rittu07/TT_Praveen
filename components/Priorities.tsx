import { priorities, promiseFull } from "@/content/site";
import { B, L } from "./L";

export function Priorities() {
  return (
    <section id="priorities" className="bg-saffron text-ink">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-24">
        <h2 className="display max-w-[22ch] text-3xl font-bold sm:text-4xl lg:text-5xl">
          <L en="Together for a better Vilavancode" ta="சிறந்த விளவங்கோட்டுக்காக, ஒன்றாக" />
        </h2>
        <blockquote className="measure mt-5 border-l-4 border-flag-green pl-5 text-lg">
          <p>
            <B t={promiseFull} />
          </p>
        </blockquote>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <div>
            <h3 className="inline-block rounded-full bg-flag-green px-3 py-1 text-sm font-semibold text-white">
              <L en="Development" ta="வளர்ச்சி" />
            </h3>
            <ul className="mt-4">
              {priorities.development.map((p, i) => (
                <li
                  key={i}
                  className="display border-t border-ink/20 py-4 text-xl font-medium sm:text-2xl"
                >
                  <B t={p} />
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="inline-block rounded-full bg-white px-3 py-1 text-sm font-semibold text-ink">
              <L en="Welfare" ta="நலன்" />
            </h3>
            <ul className="mt-4">
              {priorities.welfare.map((p, i) => (
                <li key={i} className="display border-t border-ink/20 py-4 text-xl font-medium sm:text-2xl">
                  <B t={p} />
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-ink/75">
              <L
                en="Commitments from the April 2026 campaign."
                ta="ஏப்ரல் 2026 பிரச்சாரத்தில் அளித்த உறுதிமொழிகள்."
              />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
