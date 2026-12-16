import type { MetadataRoute } from "next";
import { connection } from "next/server";
import { fetchCategories, fetchRecipeCatalog } from "@/lib/api/content";
import { fetchAllProducts } from "@/lib/api/products";
import { siteUrl } from "@/lib/site";

const STATIC_PATHS = ["/", "/aisles", "/recettes", "/specialites", "/a-propos", "/contact", "/cgv", "/mentions-legales", "/conditions-utilisation", "/confidentialite"];

/** Sitemap : pages fixes, rayons et fiches produit lus dans l'API (rendu à la demande pour refléter le catalogue). */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const base = siteUrl();
  const [categories, products, recipes] = await Promise.all([fetchCategories(), fetchAllProducts(), fetchRecipeCatalog()]);

  return [
    ...STATIC_PATHS.map((path) => ({ url: `${base}${path === "/" ? "" : path}`, changeFrequency: "weekly" as const, priority: path === "/" ? 1 : 0.5 })),
    ...(categories ?? []).map((c) => ({ url: `${base}/aisles/${c.slug}`, changeFrequency: "daily" as const, priority: 0.7 })),
    ...(recipes ?? []).map((r) => ({ url: `${base}/recettes/${r.slug}`, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...(recipes ?? []).filter((r) => r.ingredients.length > 0).map((r) => ({ url: `${base}/specialites/${r.slug}`, changeFrequency: "weekly" as const, priority: 0.6 })),
    ...products.map((p) => ({ url: `${base}/products/${p.slug}`, changeFrequency: "daily" as const, priority: 0.8 })),
  ];
}
