import type { Metadata } from "next";
import { pageMetadata } from "../seo";

export const metadata: Metadata = pageMetadata({
  title: "Farmer Testimonials — Systemic Farming Results",
  description:
    "What farmers and distributors say about GaiaNexus systemic farming and the Aman Series: stronger paddy growth, better flowering, healthier soil and lower input costs.",
  path: "/testimonials",
});

export default function TestimonialsLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}
