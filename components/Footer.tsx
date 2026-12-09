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

      {/* Developer credit, centred under the footer content */}
      <div className="border-t border-white/15">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 px-4 py-6 text-center text-sm sm:px-6 lg:px-8">
          <a
            href="https://www.grwsureinfotech.in/"
            target="_blank"
            rel="noopener"
            className="group inline-flex min-h-11 items-center gap-3 no-underline"
          >
            <span className="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-white">
              <Image src="/grwsure-logo.png" alt="" width={40} height={40} className="size-10" />
            </span>
            <span className="text-left leading-tight">
              <span className="block text-xs opacity-70">
                <L en="Developed by" ta="வடிவமைத்து உருவாக்கியது" />
              </span>
              <span className="font-semibold group-hover:underline">Grwsure Infotech</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
          <p className="opacity-60">
            © {new Date().getFullYear()} <B t={profile.name} />
          </p>
        </div>
      </div>
    </footer>
  );
}
