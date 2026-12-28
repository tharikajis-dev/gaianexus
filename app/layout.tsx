import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import Providers from "./providers";
import "./globals.css";

/**
 * GaiaNexus type pairing:
 *  - Fraunces: organic, characterful display serif (headings, wordmark,
 *    stat numerals) — fancy without losing the farming soul.
 *  - Manrope: clean modern sans for body/UI — agri-tech clarity.
 * Latin subsets only; Tamil/Chinese/Arabic fall back via the stacks in
 * globals.css (--font-display-stack / --font-body-stack).
 */
const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
});

const manrope = Manrope({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
