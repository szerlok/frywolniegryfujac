import type { MetadataRoute } from "next";
import { kontakt } from "@/lib/dane";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${kontakt.url}/sitemap.xml`,
  };
}
