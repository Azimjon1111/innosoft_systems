import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Innosoft Systems",
    short_name: "Innosoft",
    description:
      "Veb-saytlar, CRM/ERP tizimlar, mobil ilovalar va AI yechimlar — biznes o'sishi uchun dasturiy ta'minot.",
    start_url: "/uz",
    display: "standalone",
    background_color: "#050816",
    theme_color: "#050816",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
