import type { Banner, Category, Country, Recipe } from "@/lib/catalog/types";
import { api, type ApiClient } from "./client";

const TIMEOUT_MS = 3000;
// Pas de cache de données : une modification du backoffice (image, titre, prix) apparaît dès le rechargement de la vitrine.
const REQUEST = { cache: "no-store" } as const;
const signal = () => AbortSignal.timeout(TIMEOUT_MS);

/** Rayons actifs, ou `null` si l'API est injoignable. */
export async function fetchCategories(client: ApiClient = api): Promise<Category[] | null> {
  try {
    const { data, error } = await client.GET("/api/v1/categories", { ...REQUEST, signal: signal() });
    if (error || !data) return null;
    return (data.data ?? []).map((c) => ({ id: c.id, slug: c.slug, name: c.name, parentId: c.parent_id ?? null, icon: c.icon, imageUrl: c.image_url, showOnHome: c.show_on_home ?? false, homeTitle: c.home_title, homeSubtitle: c.home_subtitle }));
  } catch {
    return null;
  }
}

/** Anciennes bannières saisies avec /rayons : la route réelle de la vitrine est /aisles. */
export function normalizeCtaUrl(url: string): string {
  return url.replace(/^\/rayons(?=\/|$)/, "/aisles");
}

export type DeliveryZoneFee = { id: number; name: string; feeMinor: number; freeAboveMinor: number | null; minOrderMinor: number };

/** Barème de livraison public (zones actives), ou `null` si l'API est injoignable. */
export async function fetchDeliveryZones(client: ApiClient = api): Promise<DeliveryZoneFee[] | null> {
  try {
    const { data, error } = await client.GET("/api/v1/delivery/zones", { ...REQUEST, signal: signal() });
    if (error || !data) return null;
    return (data.data ?? []).map((z) => ({ id: z.id, name: z.name, feeMinor: z.fee_minor, freeAboveMinor: z.free_above_minor ?? null, minOrderMinor: z.min_order_minor }));
  } catch {
    return null;
  }
}

/** Bannières du carrousel d'accueil, ou `null` si l'API est injoignable. */
export async function fetchBanners(client: ApiClient = api): Promise<Banner[] | null> {
  try {
    const { data, error } = await client.GET("/api/v1/banners", { ...REQUEST, signal: signal() });
    if (error || !data) return null;
    return (data.data ?? []).map((b) => ({
      id: b.id, title: b.title, eyebrow: b.eyebrow, text: b.text, ctaLabel: b.cta_label, ctaUrl: normalizeCtaUrl(b.cta_url), imageUrl: b.image_url,
    }));
  } catch {
    return null;
  }
}

/** Recettes avec leurs ingrédients, ou `null` si l'API est injoignable. */
export async function fetchRecipes(client: ApiClient = api): Promise<Recipe[] | null> {
  try {
    const { data, error } = await client.GET("/api/v1/recipes", { ...REQUEST, signal: signal() });
    if (error || !data) return null;
    // Un combo sans ingrédient ou sans prix n'est pas commandable : on ne l'affiche pas.
    return (data.data ?? []).filter((r) => r.items.length > 0 && r.total_minor > 0).map((r) => ({
      id: r.id,
      slug: r.slug,
      name: r.name,
      icon: r.icon,
      imageUrl: r.image_url,
      totalMinor: r.total_minor,
      ingredients: r.items.map((i) => ({
        productId: i.product_id, name: i.name, saleUnit: i.sale_unit, unitPriceMinor: i.unit_price_minor, quantity: i.quantity,
      })),
    }));
  } catch {
    return null;
  }
}
/** Pays ayant des produits en vente (spécialités par pays), ou `null` si l'API est injoignable. */
export async function fetchCountries(client: ApiClient = api): Promise<Country[] | null> {
  try {
    const { data, error } = await client.GET("/api/v1/countries", { ...REQUEST, signal: signal() });
    if (error || !data) return null;
    return (data.data ?? []).map((c) => ({ id: c.id, slug: c.slug, name: c.name, flagUrl: c.flag_url, eyebrow: c.eyebrow, title: c.title, subtitle: c.subtitle, productsCount: c.products_count ?? 0 }));
  } catch {
    return null;
  }
}
