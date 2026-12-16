import type { RecipeDifficulty, RecipeIngredient } from "@/lib/catalog/types";

export const DIFFICULTY_LABEL: Record<RecipeDifficulty, string> = { facile: "Facile", moyen: "Moyen", difficile: "Difficile" };

/** « 45 min », « 1 h », « 1 h 45 ». */
export function durationLabel(minutes: number | null | undefined): string | null {
  if (!minutes || minutes <= 0) return null;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m} min`;
  return m === 0 ? `${h} h` : `${h} h ${String(m).padStart(2, "0")}`;
}

/** Quantité d'un ingrédient pour `servings` personnes (la recette est écrite pour `base` personnes). */
export function scaleQuantity(ingredient: Pick<RecipeIngredient, "saleUnit" | "quantity">, base: number, servings: number): number {
  const exact = (ingredient.quantity * servings) / Math.max(1, base);
  // Pièces : toujours à l'unité supérieure ; poids et volumes : à la dizaine la plus proche.
  if (ingredient.saleUnit === "piece") return Math.max(1, Math.ceil(exact - 1e-9));
  return Math.max(10, Math.round(exact / 10) * 10);
}

/** Choix proposés sur la fiche : 2, 4, 6 et le nombre de base de la recette. */
export function servingChoices(base: number): number[] {
  return [...new Set([2, 4, 6, base])].sort((a, b) => a - b);
}

/** Adresse d'intégration d'une vidéo YouTube, ou `null` (le lien est alors proposé tel quel). */
export function videoEmbedUrl(url: string | null | undefined): string | null {
  if (!url) return null;
  const match = url.match(/^https?:\/\/(?:www\.)?(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/);
  return match ? `https://www.youtube-nocookie.com/embed/${match[1]}` : null;
}
