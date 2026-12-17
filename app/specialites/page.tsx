import { connection } from "next/server";
import Link from "next/link";
import { Suspense } from "react";
import { CountryLabel } from "@/components/CountryLabel";
import { RecipeAddButton } from "@/components/cart/RecipeAddButton";
import { ImageWithFallback } from "@/components/ImageWithFallback";
import { fetchRecipes } from "@/lib/api/content";
import { formatMoney } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Nos spécialités en un clic - Marché de Yama", "Chaque spécialité africaine avec tous ses ingrédients, à ajouter au panier en un clic chez Marché de Yama.", "/specialites");

export default function SpecialitesPage() {
  return (
    <main className="mx-auto w-[min(1200px,calc(100%-28px))] py-8 sm:py-12">
      <h1 className="font-display text-3xl font-extrabold">Nos spécialités</h1>
      <p className="mt-2 text-muted">Choisissez un plat : tous ses ingrédients arrivent dans votre panier en un clic.</p>
      <Link href="/recettes" className="mt-2 inline-block font-extrabold text-brand-green underline">Voir les recettes pas à pas, par pays →</Link>
      <Suspense fallback={<p className="mt-8 text-muted">Chargement des spécialités…</p>}>
        <Specialities />
      </Suspense>
    </main>
  );
}

async function Specialities() {
  await connection();
  const recipes = await fetchRecipes();

  if (recipes === null) return <p role="status" className="mt-8 rounded-lg border border-line bg-white p-4 text-sm">Les spécialités sont momentanément indisponibles. Réessayez dans un instant.</p>;
  if (recipes.length === 0) return <p className="mt-8 rounded-lg border border-line bg-white p-4 text-sm">Les premières spécialités arrivent bientôt.</p>;

  return (
    <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {recipes.map((r) => (
        <li key={r.slug} className="flex min-w-0 flex-col rounded-[18px] border border-[#edf0eb] bg-white p-[9px]">
          <Link href={`/specialites/${r.slug}`} aria-label={r.name}>
            {r.imageUrl ? (
              <ImageWithFallback src={r.imageUrl} alt="" className="h-[130px] w-full rounded-[12px] sm:h-[160px]" />
            ) : (
              <span aria-hidden="true" className="grid h-[130px] w-full place-items-center rounded-[12px] bg-gradient-to-br from-[#fff0d5] to-[#f3d49b] text-6xl sm:h-[160px]">{r.icon ?? "🍲"}</span>
            )}
          </Link>
          <div className="flex flex-1 flex-col px-1 pt-3">
            {r.country && <span className="text-xs font-bold text-muted"><CountryLabel name={r.country.name} flagUrl={r.country.flagUrl} /></span>}
            <h2 className="text-sm font-extrabold leading-tight">
              <Link href={`/specialites/${r.slug}`} className="hover:underline">{r.name}</Link>
            </h2>
            <p className="mt-1 text-xs text-muted">{r.ingredients.length} ingrédient{r.ingredients.length > 1 ? "s" : ""}</p>
            <p className="my-2 flex-1 font-extrabold text-brand-red">{formatMoney(r.totalMinor)}</p>
            <RecipeAddButton recipe={r} />
          </div>
        </li>
      ))}
    </ul>
  );
}
