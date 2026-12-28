import type { Metadata } from "next";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({
  title: "Systemic Farming News & Insights",
  description:
    "Updates from GaiaNexus on systemic farming, Aman Series product launches, paddy field results, seaweed bioactives and pollinator-safe plant defense priming.",
  path: "/blog",
});

export default function BlogLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
