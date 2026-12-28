import type { Metadata } from "next";
import localFont from "next/font/local";
import Providers from "./providers";
import Chatbot from "./components/Chatbot";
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

export const metadata: Metadata = {
  title: "GaiaNexus — Food That Nourishes. Farming That Heals.",
  description:
    "GaiaNexus Private Limited delivers systemic farming solutions that bridge natural farming with commercial efficiency — without harmful pesticides. Dual defense & growth technology for large-scale agriculture.",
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
        <Providers>
          {children}
          <Chatbot />
        </Providers>
      </body>
    </html>
  );
}
