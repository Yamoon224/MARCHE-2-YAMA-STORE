import type { Category } from "@/lib/catalog/types";

export type Aisle = { category: Category; children: Category[] };

/** Grands rayons (sans parent) avec leurs sous-catégories ; un rayon dont le parent est introuvable remonte au premier niveau. */
export function groupAisles(categories: Category[]): Aisle[] {
  const ids = new Set(categories.map((c) => c.id));
  const top = categories.filter((c) => c.parentId == null || !ids.has(c.parentId));

  return top.map((category) => ({ category, children: categories.filter((c) => c.parentId === category.id) }));
}
