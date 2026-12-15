import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Pages personnelles ou sans intérêt pour le référencement.
      disallow: ["/api/", "/cart", "/checkout", "/orders", "/notifications", "/login", "/forgot-password", "/reset-password", "/tracking"],
    },
    sitemap: `${siteUrl()}/sitemap.xml`,
  };
}
