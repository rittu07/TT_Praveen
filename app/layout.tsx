import type { Metadata, Viewport } from "next";
import { Anek_Tamil, Hind_Madurai } from "next/font/google";
import "./globals.css";

const anek = Anek_Tamil({
  subsets: ["tamil", "latin"],
  variable: "--font-anek",
  axes: ["wdth"],
  display: "swap",
});

const hind = Hind_Madurai({
  subsets: ["tamil", "latin"],
  weight: ["400", "500", "600"],
  variable: "--font-hind",
  display: "swap",
});

export const metadata: Metadata = {
  // Set NEXT_PUBLIC_SITE_URL to the live address so share previews use absolute links.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: "Dr. T. T. Praveen MLA | Vilavancode",
  description:
    "Dr. T. T. Praveen, Indian National Congress MLA for Vilavancode (233), Kanniyakumari. Constituency work, priorities, and a direct way to raise a request with his office. விளவங்கோடு சட்டமன்ற உறுப்பினர்.",
  twitter: {
    card: "summary_large_image",
    title: "Dr. T. T. Praveen MLA | Vilavancode",
    description: "Constituency work and a direct line to the MLA's office.",
    images: ["/og.jpg"],
  },
  openGraph: {
    title: "Dr. T. T. Praveen MLA | Vilavancode",
    description: "Constituency work and a direct line to the MLA's office.",
    locale: "ta_IN",
    alternateLocale: ["en_IN"],
    type: "website",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Dr. T. T. Praveen, MLA for Vilavancode" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#f7931e",
};

const bootLang = `try{var l=localStorage.getItem("ttp-lang");if(l==="en"||l==="ta"){document.documentElement.dataset.lang=l;document.documentElement.lang=l;}}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ta" data-lang="ta" className={`${anek.variable} ${hind.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootLang }} />
      </head>
      <body className="bg-bg text-ink">{children}</body>
    </html>
  );
}
