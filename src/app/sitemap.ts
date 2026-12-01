import type { MetadataRoute } from "next";
import { kontakt } from "@/lib/dane";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: kontakt.url, changeFrequency: "monthly", priority: 1 }];
}
