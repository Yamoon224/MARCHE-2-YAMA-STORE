"use client";

import Link from "next/link";
import { useState } from "react";
import { formatQuantity, lineTotalMinor } from "@/lib/cart/cart";
import { useCart } from "@/lib/cart/CartProvider";
import type { Recipe } from "@/lib/catalog/types";
import { formatMoney } from "@/lib/format";
import { scaleQuantity, servingChoices } from "@/lib/recipes/recipes";
import { ImageWithFallback } from "../ImageWithFallback";

/**
 * Ingrédients d'une recette : nombre de personnes, cases à cocher (on décoche ce qu'on a déjà)
 * et ajout au panier de la sélection en un clic.
 */
export function RecipeIngredients({ recipe }: { recipe: Recipe }) {
  const { add } = useCart();
  const base = recipe.servings ?? 4;
  const [servings, setServings] = useState(base);
  const [unchecked, setUnchecked] = useState<Set<number>>(() => new Set(recipe.ingredients.filter((i) => i.isOptional).map((i) => i.productId)));
  const [added, setAdded] = useState(false);

  if (recipe.ingredients.length === 0) return <p className="text-sm text-muted">Les ingrédients de cette recette seront bientôt disponibles.</p>;

  const lines = recipe.ingredients.map((i) => ({ ...i, quantity: scaleQuantity(i, base, servings) }));
  const selected = lines.filter((l) => !unchecked.has(l.productId));
  const total = selected.reduce((sum, l) => sum + lineTotalMinor(l), 0);

  const toggle = (id: number) => {
    setAdded(false);
    setUnchecked((current) => {
      const next = new Set(current);
      if (!next.delete(id)) next.add(id);
      return next;
    });
  };

  function addSelected() {
    for (const l of selected) add({ productId: l.productId, name: l.name, imageUrl: l.imageUrl, saleUnit: l.saleUnit, unitPriceMinor: l.unitPriceMinor }, l.quantity);
    setAdded(true);
  }

  return (
    <div>
      <fieldset className="flex flex-wrap items-center gap-2">
        <legend className="mb-2 text-sm font-bold">Nombre de personnes</legend>
        {servingChoices(base).map((n) => (
          <button
            key={n}
            type="button"
            aria-pressed={n === servings}
            onClick={() => { setServings(n); setAdded(false); }}
            className={`h-11 min-w-11 rounded-full border-2 px-3 font-extrabold ${n === servings ? "border-brand-green bg-brand-green text-white" : "border-line bg-white"}`}
          >
            {n}
          </button>
        ))}
      </fieldset>

      <ul className="mt-4 divide-y divide-line rounded-2xl border border-line bg-white">
        {lines.map((l) => (
          <li key={l.productId} className="flex items-center gap-3 p-3">
            <input type="checkbox" id={`ing-${l.productId}`} checked={!unchecked.has(l.productId)} onChange={() => toggle(l.productId)} className="h-5 w-5 shrink-0 accent-[#154d2b]" />
            <ImageWithFallback src={l.imageUrl} alt="" className="h-14 w-14 shrink-0 rounded-lg" />
            <label htmlFor={`ing-${l.productId}`} className="min-w-0 flex-1">
              <span className="block text-sm font-extrabold">{l.name}</span>
              <span className="text-xs text-muted">{formatQuantity(l)}{l.isOptional ? " · facultatif" : ""}</span>
            </label>
            <span className="shrink-0 text-right text-sm">
              <b className="block text-brand-red">{formatMoney(lineTotalMinor(l))}</b>
              {l.productSlug && <Link href={`/products/${l.productSlug}`} className="text-xs font-bold underline">Voir</Link>}
            </span>
          </li>
        ))}
      </ul>

      <button
        type="button"
        onClick={addSelected}
        disabled={selected.length === 0}
        className="mt-4 min-h-12 w-full rounded-full bg-brand-green px-4 py-3 text-sm font-extrabold text-white transition hover:bg-brand-green-dark disabled:bg-black/20 sm:text-base"
      >
        {added ? "Ajouté au panier ✓" : `Ajouter les ingrédients sélectionnés au panier · ${formatMoney(total)}`}
      </button>
      {added && <p role="status" className="mt-2 text-center text-sm"><Link href="/cart" className="font-extrabold underline">Voir mon panier</Link></p>}
      <p className="mt-2 text-center text-xs text-muted">Décochez ce que vous avez déjà. Retrait gratuit en magasin.</p>
    </div>
  );
}
