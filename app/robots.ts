import { MetadataRoute } from "next";
import { getBaseUrl } from "@/lib/fetcher";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = getBaseUrl() || "http://localhost:3000";

  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: "/api/", // Block search crawlers from index API data adapters
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
