import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import Script from "next/script";
import { Barlow_Condensed, Manrope, Oswald } from "next/font/google";
import { profile } from "@/data/profile";
import "./globals.css";

const displayFont = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  display: "swap",
  variable: "--font-display",
});

const editorialFont = Oswald({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
  variable: "--font-editorial",
});

const uiFont = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
  variable: "--font-ui",
});

const publicSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
const siteTitle = "Abhijith G Mogaveer | Signal & Power Integrity Engineer";
const siteDescription =
  "Engineering portfolio of Abhijith G Mogaveer — Signal Integrity, Power Integrity, Thermal Analysis and high-speed PCB / SERDES analysis.";
const socialImage = "/og-image.png";

export const metadata: Metadata = {
  ...(publicSiteUrl
    ? { metadataBase: new URL(publicSiteUrl), alternates: { canonical: "/" } }
    : {}),
  title: {
    default: siteTitle,
    template: "%s | Abhijith G Mogaveer",
  },
  description: siteDescription,
  applicationName: "Abhijith G Mogaveer — Engineering Portfolio",
  authors: [{ name: profile.name, url: profile.linkedin }],
  creator: profile.name,
  publisher: profile.name,
  keywords: [
    "Signal Integrity Engineer",
    "Power Integrity Engineer",
    "Thermal Analysis",
    "SERDES",
    "High-Speed PCB",
    "IBIS-AMI",
    "S-parameters",
    "HyperLynx",
    "Ansys SIwave",
    "Ansys HFSS",
  ],
  openGraph: {
    ...(publicSiteUrl ? { url: publicSiteUrl } : {}),
    type: "website",
    locale: "en_IN",
    title: "Abhijith G Mogaveer | Engineer the Invisible",
    description: "Signal Integrity · Power Integrity · Thermal Analysis · High-Speed PCB Engineering",
    siteName: "Abhijith G Mogaveer",
    images: [
      {
        url: socialImage,
        width: 1200,
        height: 630,
        alt: "Abhijith G Mogaveer — Signal Integrity, Power Integrity and Thermal Analysis Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Abhijith G Mogaveer | Signal & Power Integrity Engineer",
    description: "Signal Integrity · Power Integrity · Thermal Analysis · High-Speed PCB Engineering",
    images: [socialImage],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#070708",
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  description: siteDescription,
  email: `mailto:${profile.email}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Bengaluru",
    addressCountry: "IN",
  },
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: [
    "Signal Integrity",
    "Power Integrity",
    "Thermal Analysis",
    "High-speed PCB analysis",
    "SERDES channel analysis",
    "IBIS and IBIS-AMI models",
    "S-parameter analysis",
    "Power distribution network analysis",
  ],
  ...(publicSiteUrl ? { url: publicSiteUrl } : {}),
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const safePersonSchema = JSON.stringify(personSchema).replace(/</g, "\\u003c");

  return (
    <html lang="en" suppressHydrationWarning className={`${displayFont.variable} ${editorialFont.variable} ${uiFont.variable}`}>
      <body>
        <Script id="portfolio-theme-init" strategy="beforeInteractive">{`(()=>{try{const key="agm-portfolio-theme";const stored=localStorage.getItem(key);const mode=stored==="dark"||stored==="light"||stored==="system"?stored:"dark";const prefersDark=window.matchMedia&&window.matchMedia("(prefers-color-scheme: dark)").matches;const resolved=mode==="system"?(prefersDark?"dark":"light"):mode;const root=document.documentElement;root.dataset.theme=resolved;root.dataset.themeMode=mode;root.style.colorScheme=resolved;const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.setAttribute("content",resolved==="dark"?"#070708":"#f5f3ef");}catch{document.documentElement.dataset.theme="dark";document.documentElement.dataset.themeMode="dark";}})();`}</Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safePersonSchema }}
        />
        {children}
      </body>
    </html>
  );
}
