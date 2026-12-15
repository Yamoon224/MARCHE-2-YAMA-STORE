import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { fetchCategories } from "@/lib/api/content";
import { fetchAllProducts } from "@/lib/api/products";
import { siteUrl } from "@/lib/site";

const STATIC_PATHS = ["/", "/aisles", "/a-propos", "/contact", "/cgv", "/mentions-legales", "/conditions-utilisation", "/confidentialite"];

/** Sitemap : pages fixes, rayons et fiches produit lus dans l'API (rendu à la demande pour refléter le catalogue). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const base = siteUrl();
  const [categories, products] = await Promise.all([fetchCategories(), fetchAllProducts()]);

  return [
    ...STATIC_PATHS.map((path) => ({ url: `${base}${path === "/" ? "" : path}`, changeFrequency: "weekly" as const, priority: path === "/" ? 1 : 0.5 })),
    ...(categories ?? []).map((c) => ({ url: `${base}/aisles/${c.slug}`, changeFrequency: "daily" as const, priority: 0.7 })),
    ...products.map((p) => ({ url: `${base}/products/${p.slug}`, changeFrequency: "daily" as const, priority: 0.8 })),
  ];
}
