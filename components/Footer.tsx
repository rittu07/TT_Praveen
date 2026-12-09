import Image from "next/image";
import { profile } from "@/content/site";
import { B, L } from "./L";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="tricolour" aria-hidden />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div>
          <p className="display text-2xl font-semibold">
            <B t={profile.name} />
          </p>
          <p className="mt-2 opacity-75">
            <B t={profile.role} />
            <br />
            <B t={profile.seat} />
            <br />
            <B t={profile.party} />
          </p>
          <a
            href="https://www.grwsureinfotech.in/"
            target="_blank"
            rel="noopener"
            className="group mt-8 inline-flex min-h-11 items-center gap-4 rounded-full bg-white/[0.06] py-2 pl-2 pr-5 no-underline ring-1 ring-white/15 transition-colors hover:bg-white/10"
          >
            <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-full bg-white">
              <Image src="/grwsure-logo.png" alt="" width={56} height={56} className="size-14" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm opacity-75">
                <L en="Developed by" ta="வடிவமைத்து உருவாக்கியது" />
              </span>
              <span className="display text-xl font-semibold group-hover:underline">Grwsure Infotech</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        </div>
        <nav aria-label="Footer">
          <ul className="grid gap-2 opacity-90">
            {[
              { href: "#work", en: "Work", ta: "களப்பணி" },
              { href: "#people", en: "Photos", ta: "படங்கள்" },
              { href: "#priorities", en: "Priorities", ta: "முன்னுரிமைகள்" },
              { href: "#journey", en: "Journey", ta: "பயணம்" },
              { href: "#community", en: "Thanal housing", ta: "Thanal வீட்டுவசதி" },
              { href: "#press", en: "Press", ta: "செய்திகள்" },
              { href: "#request", en: "Raise a request", ta: "கோரிக்கை அனுப்ப" },
            ].map((n) => (
              <li key={n.href}>
                <a href={n.href} className="no-underline hover:underline">
                  <L en={n.en} ta={n.ta} />
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p className="text-sm opacity-70">
          <L
            en="Information on this site is drawn from Dr. Praveen's public posts and published news reports."
            ta="இத்தளத்தின் தகவல்கள் டாக்டர் பிரவீன் அவர்களின் பொதுப் பதிவுகள் மற்றும் வெளியான செய்திகளிலிருந்து தொகுக்கப்பட்டவை."
          />
        </p>
      </div>

      <div className="border-t border-white/15">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-sm opacity-60 sm:px-6 lg:px-8">
          © {new Date().getFullYear()} <B t={profile.name} />
        </p>
      </div>
    </footer>
  );
}
