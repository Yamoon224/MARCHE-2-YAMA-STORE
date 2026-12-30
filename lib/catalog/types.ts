import type { SaleUnit } from "@/lib/cart/cart";

export type Product = {
  id: number;
  slug: string;
  name: string;
  imageUrl?: string | null;
  /** Galerie complète (couverture comprise) quand l'API en fournit plusieurs ; sinon seule `imageUrl` est affichée. */
  images?: string[];
  description?: string | null;
  categoryId?: number;
  priceMinor: number;
  /** Ancien prix : présent uniquement pour un produit en promotion. */
  oldPriceMinor?: number;
  unit: string;
  saleUnit: SaleUnit;
  soldOut?: boolean;
  /** Nom du format de ce produit (ex. « Gros 500g pour 2 personnes »). */
  variantLabel?: string | null;
  countryId?: number | null;
  /** Formats disponibles du même article (fiche produit), cette fiche comprise. */
  variants?: ProductVariant[];
};

export type ProductVariant = { slug: string; label: string; priceMinor: number; unit: string; saleUnit?: string };

export type Category = {
  id: number;
  slug: string;
  name: string;
  /** Rayon parent ; absent pour un grand rayon. */
  parentId?: number | null;
  icon?: string | null;
  imageUrl?: string | null;
  /** Rayon affiché comme section de l'accueil (titre et sous-titre pilotés depuis le backoffice). */
  showOnHome: boolean;
  homeTitle?: string | null;
  homeSubtitle?: string | null;
};

/** Pays des « spécialités par pays » (accueil). */
export type Country = {
  id: number;
  slug: string;
  name: string;
  flagUrl?: string | null;
  eyebrow?: string | null;
  title?: string | null;
  subtitle?: string | null;
  /** Produits en vente de ce pays. */
  productsCount: number;
};

export type Banner = { id: number; title: string; eyebrow?: string | null; text?: string | null; ctaLabel: string; ctaUrl: string; imageUrl?: string | null };

export type RecipeIngredient = {
  productId: number;
  name: string;
  saleUnit: SaleUnit;
  unitPriceMinor: number;
  /** Unité de base : pièces, grammes ou millilitres. */
  quantity: number;
  productSlug?: string;
  imageUrl?: string | null;
  /** Ingrédient facultatif : décoché par défaut sur la fiche recette. */
  isOptional?: boolean;
};

export type RecipeStep = { title: string; text: string; minutes?: number | null };

export type RecipeDifficulty = "facile" | "moyen" | "difficile";

export type Recipe = {
  id: number;
  slug: string;
  name: string;
  icon?: string | null;
  imageUrl?: string | null;
  totalMinor: number;
  ingredients: RecipeIngredient[];
  country?: { slug: string; name: string; flagUrl?: string | null } | null;
  summary?: string | null;
  difficulty?: RecipeDifficulty;
  /** Préparation et cuisson, en minutes. */
  durationMinutes?: number | null;
  /** Nombre de personnes pour lequel les quantités sont données. */
  servings?: number;
  videoUrl?: string | null;
  tip?: string | null;
  steps?: RecipeStep[];
};