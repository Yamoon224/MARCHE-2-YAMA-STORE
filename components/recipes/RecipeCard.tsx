import Link from "next/link";
import type { Recipe } from "@/lib/catalog/types";
import { DIFFICULTY_LABEL, durationLabel } from "@/lib/recipes/recipes";
import { CountryLabel } from "../CountryLabel";
import { ImageWithFallback } from "../ImageWithFallback";

/** Carte d'une recette : image, pays, titre, résumé, durée et difficulté. */
export function RecipeCard({ recipe }: { recipe: Recipe }) {
  const duration = durationLabel(recipe.durationMinutes);

  return (
    <article className="relative flex min-w-0 flex-col overflow-hidden rounded-[18px] border border-[#edf0eb] bg-white transition hover:-translate-y-1 hover:shadow-[0_12px_25px_#4d00101c]">
      {recipe.imageUrl ? (
        <ImageWithFallback src={recipe.imageUrl} alt="" className="aspect-[4/3] w-full object-contain!" />
      ) : (
        <span aria-hidden="true" className="grid aspect-[4/3] w-full place-items-center bg-gradient-to-br from-[#fff0d5] to-[#f3d49b] text-6xl">{recipe.icon ?? "🍲"}</span>
      )}
      <div className="flex flex-1 flex-col gap-2 p-4">
        {recipe.country && <span className="self-start rounded-full bg-[#ffdc37] px-2.5 py-0.5 text-xs font-extrabold text-[#154d2b]"><CountryLabel name={recipe.country.name} flagUrl={recipe.country.flagUrl} /></span>}
        <h3 className="text-base font-extrabold leading-tight">
          {/* Toute la carte est cliquable grâce au pseudo-élément du lien. */}
          <Link href={`/recettes/${recipe.slug}`} className="after:absolute after:inset-0 hover:underline">{recipe.name}</Link>
        </h3>
        {recipe.summary && <p className="line-clamp-3 text-sm leading-relaxed text-muted">{recipe.summary}</p>}
        <p className="mt-auto pt-1 text-xs font-bold text-[#154d2b]">
          {[duration && `⏱ ${duration}`, DIFFICULTY_LABEL[recipe.difficulty ?? "facile"]].filter(Boolean).join(" · ")}
        </p>
      </div>
    </article>
  );
}
