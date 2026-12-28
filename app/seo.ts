import type { Metadata } from "next";
import en from "@/messages/en.json";

/**
 * Central SEO constants + structured data for GaiaNexus.
 * Canonical production domain — all canonical/OG/sitemap URLs derive
 * from this, so preview deployments never canonicalise to themselves.
 */
export const SITE_URL = "https://gaianexus.tech";
export const SITE_NAME = "GaiaNexus";
export const SITE_TAGLINE = "Food That Nourishes. Farming That Heals.";

export const HOME_TITLE =
  "GaiaNexus — Systemic Farming & Natural Agricultural Inputs";
export const HOME_DESCRIPTION =
  "GaiaNexus Private Limited bridges natural farming with chemical nitrogen efficiency — without harmful pesticides. Systemic farming with soil regeneration, plant defense priming and seaweed bioactives: up to 40% lower input cost, up to 20% yield increase, 100% naturally processed Aman inputs.";

export const SEO_KEYWORDS = [
  "systemic farming",
  "natural agricultural inputs",
  "organic farming inputs",
  "soil nutrient regeneration",
  "plant defense priming",
  "Bacillus subtilis biological fungicide",
  "seaweed bioactives",
  "biofertilizer",
  "pollinator-safe farming",
  "sustainable agriculture India",
  "Aman BioVaccine",
  "Aman Oceanus",
  "GaiaNexus",
];

export const OG_IMAGE = {
  url: "/og-image.jpg",
  width: 1200,
  height: 630,
  alt: "GaiaNexus — Food That Nourishes. Farming That Heals. Aman natural agricultural inputs in a green field",
};

/** Shared OpenGraph/Twitter/robots block; override title/description/url per route. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title,
    description,
    keywords: SEO_KEYWORDS,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_IN",
      alternateLocale: ["ta_IN", "zh_CN", "ar"],
      title,
      description,
      url,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}

/**
 * JSON-LD structured data. Facts only, taken from the site's own copy:
 * no offers/prices, no ratings/reviews, no invented address or profiles.
 * FAQPage schema is intentionally omitted — the page has no visible FAQ
 * section, and schema must match visible content (see SEO.md).
 */
export function structuredData() {
  const organization = {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: "GaiaNexus Private Limited",
    alternateName: "Gaia Nexus",
    url: SITE_URL,
    logo: `${SITE_URL}/assets/gaia-nexus-logo.png`,
    image: `${SITE_URL}/og-image.jpg`,
    slogan: SITE_TAGLINE,
    description: HOME_DESCRIPTION,
    email: "gaianexustech@gmail.com",
    telephone: "+91-7708240744",
    contactPoint: [
      {
        "@type": "ContactPoint",
        contactType: "sales",
        email: "gaianexustech@gmail.com",
        telephone: "+91-7708240744",
        availableLanguage: ["en", "ta"],
      },
      {
        "@type": "ContactPoint",
        contactType: "customer support",
        telephone: "+91-9597342014",
        availableLanguage: ["en", "ta"],
      },
    ],
  };

  const website = {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: "Gaia Nexus",
    url: SITE_URL,
    inLanguage: ["en", "ta", "zh", "ar"],
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const webPage = {
    "@type": "WebPage",
    "@id": `${SITE_URL}/#webpage`,
    url: SITE_URL,
    name: HOME_TITLE,
    description: HOME_DESCRIPTION,
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#organization` },
    primaryImageOfPage: `${SITE_URL}/og-image.jpg`,
    inLanguage: "en",
  };

  const productList = {
    "@type": "ItemList",
    "@id": `${SITE_URL}/#products`,
    name: "Aman Series — Complete Crop Solutions",
    description:
      "100% naturally processed agricultural inputs, manufactured in collaboration with Indigo Aqua.",
    numberOfItems: en.products.items.length,
    itemListElement: en.products.items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      item: {
        "@type": "Product",
        name: item.name,
        category: item.tag,
        description: item.body,
        brand: { "@type": "Brand", name: "Aman" },
        manufacturer: { "@id": `${SITE_URL}/#organization` },
      },
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [organization, website, webPage, productList],
  };
}
