import type { Category } from "@/lib/catalog/types";

export type Aisle = { category: Category; children: Category[] };

/** Grands rayons (sans parent) avec leurs sous-catégories ; un rayon dont le parent est introuvable remonte au premier niveau. */
export function groupAisles(categories: Category[]): Aisle[] {
  const ids = new Set(categories.map((c) => c.id));
  const top = categories.filter((c) => c.parentId == null || !ids.has(c.parentId));

  const aisles = top.map((category) => ({ category, children: categories.filter((c) => c.parentId === category.id) }));
  // Tri stable : rayons alimentaires d'abord, non alimentaires (bijoux, hygiène, maison…) à la fin.
  return aisles
    .map((aisle, index) => ({ aisle, index, nonFood: isNonFood(aisle.category) }))
    .sort((a, b) => Number(a.nonFood) - Number(b.nonFood) || a.index - b.index)
    .map((x) => x.aisle);
}

const NON_FOOD = /bijou|accessoire|hygiene|beaute|maison|entretien|cosmetique|vetement|mode|artisanat|decoration/;

function isNonFood(c: Category): boolean {
  const text = `${c.slug} ${c.name}`.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  return NON_FOOD.test(text);
}
