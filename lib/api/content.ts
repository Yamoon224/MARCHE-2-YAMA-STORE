import type { Banner, Category, Country, Recipe } from "@/lib/catalog/types";
import { api, type ApiClient } from "./client";
import type { components } from "./schema";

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

type ApiRecipe = components["schemas"]["Recipe"];

function toRecipe(r: ApiRecipe): Recipe {
  return {
    id: r.id,
    slug: r.slug,
    name: r.name,
    icon: r.icon,
    imageUrl: r.image_url,
    totalMinor: r.total_minor,
    ingredients: r.items.map((i) => ({
      productId: i.product_id, name: i.name, saleUnit: i.sale_unit, unitPriceMinor: i.unit_price_minor, quantity: i.quantity,
      productSlug: i.product_slug, imageUrl: i.image_url, isOptional: i.is_optional ?? false,
    })),
    country: r.country?.slug ? { slug: r.country.slug, name: r.country.name ?? "", flagUrl: r.country.flag_url } : null,
    summary: r.summary,
    difficulty: r.difficulty ?? "facile",
    durationMinutes: r.duration_minutes,
    servings: r.servings ?? 4,
    videoUrl: r.video_url,
    tip: r.tip,
    steps: (r.steps ?? []).map((s) => ({ title: s.title, text: s.text, minutes: s.minutes })),
  };
}

/** Toutes les recettes actives (avec ou sans ingrédients), ou `null` si l'API est injoignable. */
export async function fetchRecipeCatalog(client: ApiClient = api): Promise<Recipe[] | null> {
  try {
    const { data, error } = await client.GET("/api/v1/recipes", { ...REQUEST, signal: signal() });
    if (error || !data) return null;
    return (data.data ?? []).map(toRecipe);
  } catch {
    return null;
  }
}

/** Recettes commandables (combos de l'accueil), ou `null` si l'API est injoignable. */
export async function fetchRecipes(client: ApiClient = api): Promise<Recipe[] | null> {
  const recipes = await fetchRecipeCatalog(client);
  // Un combo sans ingrédient ou sans prix n'est pas commandable : on ne l'affiche pas.
  return recipes && recipes.filter((r) => r.ingredients.length > 0 && r.totalMinor > 0);
}

/** Une fiche recette : `undefined` si elle n'existe pas, `null` si l'API est injoignable. */
export async function fetchRecipe(slug: string, client: ApiClient = api): Promise<Recipe | null | undefined> {
  try {
    const { data, response } = await client.GET("/api/v1/recipes/{slug}", { params: { path: { slug } }, ...REQUEST, signal: signal() });
    if (response.status === 404) return undefined;
    return data?.data ? toRecipe(data.data) : null;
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
