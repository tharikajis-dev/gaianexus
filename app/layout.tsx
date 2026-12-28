import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Providers from "./providers";
import Chatbot from "./components/Chatbot";
import {
  HOME_DESCRIPTION,
  HOME_TITLE,
  OG_IMAGE,
  SEO_KEYWORDS,
  SITE_NAME,
  SITE_URL,
  structuredData,
} from "./seo";
import "./globals.css";

/**
 * GaiaNexus type pairing:
 *  - Fraunces: organic, characterful display serif (headings, wordmark,
 *    stat numerals) — fancy without losing the farming soul.
 *  - Manrope: clean modern sans for body/UI — agri-tech clarity.
 * Latin subsets only; Tamil/Chinese/Arabic fall back via the stacks in
 * globals.css (--font-display-stack / --font-body-stack).
 *
 * Self-hosted variable woff2 files (app/fonts/, SIL OFL 1.1 — see the
 * *-OFL.txt files alongside them) instead of next/font/google: the
 * Google loader in this Next version crashes on Fraunces' multi-axis
 * variable-font CSS during Vercel builds ("Cannot read properties of
 * null (reading '1')" in @next/font google loader), and local files
 * also mean the build never fetches fonts from the network.
 */
const fraunces = localFont({
  src: [
    {
      path: "./fonts/Fraunces-Variable.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/Fraunces-Italic-Variable.woff2",
      weight: "400 700",
      style: "italic",
    },
  ],
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const manrope = localFont({
  src: [
    {
      path: "./fonts/Manrope-Variable.woff2",
      weight: "400 800",
      style: "normal",
    },
  ],
  variable: "--font-body",
  display: "swap",
  fallback: ["Segoe UI", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
});

export const viewport: Viewport = {
  themeColor: "#081C14",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: "%s | GaiaNexus",
  },
  description: HOME_DESCRIPTION,
  keywords: SEO_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: "GaiaNexus Private Limited", url: SITE_URL }],
  creator: "GaiaNexus Private Limited",
  publisher: "GaiaNexus Private Limited",
  category: "agriculture",
  alternates: {
    canonical: SITE_URL,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    alternateLocale: ["ta_IN", "zh_CN", "ar"],
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: SITE_URL,
    images: [OG_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    images: [OG_IMAGE.url],
  },
  icons: {
    icon: "/icon.png",
    apple: "/apple-icon.png",
  },
  manifest: "/manifest.webmanifest",
  // Search-engine verification codes are env-driven so no placeholder
  // codes are ever shipped: set GOOGLE_SITE_VERIFICATION /
  // BING_SITE_VERIFICATION in Vercel after registering in Search
  // Console / Bing Webmaster Tools (see SEO.md).
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION
      ? { google: process.env.GOOGLE_SITE_VERIFICATION }
      : {}),
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${fraunces.variable} ${manrope.variable}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData()),
          }}
        />
        <Providers>
          {children}
          <Chatbot />
        </Providers>
      </body>
    </html>
  );
}
