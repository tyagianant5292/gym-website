import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://tigergym.ae",
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
