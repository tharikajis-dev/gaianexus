import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "GaiaNexus — Food That Nourishes. Farming That Heals.",
    short_name: "GaiaNexus",
    description:
      "Systemic farming and 100% naturally processed Aman agricultural inputs by GaiaNexus Private Limited.",
    start_url: "/",
    display: "standalone",
    background_color: "#FAF5EE",
    theme_color: "#081C14",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
