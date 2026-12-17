import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { CountryLabel } from "@/components/CountryLabel";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { RecipeIngredients } from "@/components/recipes/RecipeIngredients";
import { fetchRecipe } from "@/lib/api/content";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const recipe = await fetchRecipe(slug);
  if (!recipe) return { title: "Spécialité - Marché de Yama" };
  return pageMetadata(`Spécialité ${recipe.name} - Marché de Yama`, `Tous les ingrédients du plat ${recipe.name}, à ajouter au panier en un clic.`, `/specialites/${slug}`);
}

/** Marqueur : indique que les métadonnées dépendent de données lues à la demande. */
async function DynamicMarker() {
  await connection();
  return null;
}

export default function SpecialityPage({ params }: Props) {
  return (
    <main className="mx-auto w-[min(1000px,calc(100%-28px))] py-6 sm:py-10">
      <Suspense fallback={<p className="text-muted">Chargement de la spécialité…</p>}>
        <Detail params={params} />
      </Suspense>
      <Suspense>
        <DynamicMarker />
      </Suspense>
    </main>
  );
}

async function Detail({ params }: Props) {
  await connection();
  const { slug } = await params;
  const recipe = await fetchRecipe(slug);
  if (recipe === undefined) notFound();
  if (recipe === null) return <p role="status" className="rounded-lg border border-line bg-white p-4 text-sm">Cette spécialité est momentanément indisponible. Réessayez dans un instant.</p>;

  return (
    <>
      <p className="text-sm"><Link href="/specialites" className="font-bold underline">← Nos spécialités</Link></p>
      <div className="mt-4 grid items-start gap-6 md:grid-cols-[1fr_1.2fr]">
        <div className="md:sticky md:top-36">
          {recipe.imageUrl ? (
            <ImageWithFallback src={recipe.imageUrl} alt={recipe.name} className="aspect-[4/3] w-full rounded-[22px] object-contain!" />
          ) : (
            <span aria-hidden="true" className="grid h-[180px] w-full place-items-center rounded-[22px] bg-gradient-to-br from-[#fff0d5] to-[#f3d49b] text-8xl md:h-[300px]">{recipe.icon ?? "🍲"}</span>
          )}
          {recipe.country && <span className="mt-4 inline-block rounded-full bg-[#ffdc37] px-3 py-1 text-sm font-extrabold text-[#154d2b]"><CountryLabel name={recipe.country.name} flagUrl={recipe.country.flagUrl} /></span>}
          <h1 className="mt-2 font-display text-3xl font-extrabold">{recipe.name}</h1>
          {recipe.summary && <p className="mt-2 text-sm leading-6 text-muted">{recipe.summary}</p>}
          <Link href={`/recettes/${recipe.slug}`} className="mt-3 inline-block font-extrabold text-brand-green underline">Voir la recette et la préparation →</Link>
        </div>
        <section aria-labelledby="ingredients-titre">
          <h2 id="ingredients-titre" className="mb-3 text-xl font-extrabold">Les ingrédients</h2>
          <RecipeIngredients recipe={recipe} />
        </section>
      </div>
    </>
  );
}
