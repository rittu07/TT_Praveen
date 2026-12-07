import { ActionBar } from "@/components/ActionBar";
import { Community } from "@/components/Community";
import { Fieldwork } from "@/components/Fieldwork";
import { Footer } from "@/components/Footer";
import { Gallery } from "@/components/Gallery";
import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Journey } from "@/components/Journey";
import { Press } from "@/components/Press";
import { Priorities } from "@/components/Priorities";
import { Request } from "@/components/Request";

export default function Home() {
  return (
    <>
      <a
        href="#main"
        className="sr-only z-50 rounded bg-accent px-4 py-2 text-accent-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        <span lang="ta" className="l-ta">உள்ளடக்கத்துக்குச் செல்ல</span>
        <span lang="en" className="l-en">Skip to content</span>
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Fieldwork />
        <Gallery />
        <Priorities />
        <Journey />
        <Community />
        <Press />
        <Request />
      </main>
      <Footer />
      <ActionBar />
    </>
  );
}
