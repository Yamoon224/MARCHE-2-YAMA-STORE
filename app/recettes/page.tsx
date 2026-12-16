import { connection } from "next/server";
import Link from "next/link";
import { Suspense } from "react";
import { RecipeCard } from "@/components/recipes/RecipeCard";
import { fetchRecipeCatalog } from "@/lib/api/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata("Nos recettes africaines par pays - Marché de Yama", "Les recettes populaires d'Afrique, pays par pays : ingrédients, étapes et panier en un clic chez Marché de Yama.", "/recettes");

type SearchParams = Promise<{ pays?: string }>;

// Cache Components : les données sont lues sous Suspense, le titre est rendu immédiatement.
export default function RecettesPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main className="mx-auto w-[min(1200px,calc(100%-28px))] py-8 sm:py-12">
      <h1 className="font-display text-3xl font-extrabold">Idées de recettes africaines</h1>
      <p className="mt-2 text-muted">Les recettes populaires pays par pays, avec les ingrédients à ajouter au panier en un clic.</p>
      <Suspense fallback={<p className="mt-8 text-muted">Chargement des recettes…</p>}>
        <Recipes searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Recipes({ searchParams }: { searchParams: SearchParams }) {
  await connection();
  const [recipes, { pays }] = await Promise.all([fetchRecipeCatalog(), searchParams]);

  // Les pays proposés sont ceux qui ont au moins une recette, dans l'ordre des recettes.
  const countries = [...new Map((recipes ?? []).flatMap((r) => (r.country ? [[r.country.slug, r.country] as const] : []))).values()];
  const selected = countries.find((c) => c.slug === pays);
  const groups = selected
    ? [{ key: selected.slug, title: `Recettes populaires : ${selected.name}`, items: (recipes ?? []).filter((r) => r.country?.slug === selected.slug) }]
    : [
        ...countries.map((c) => ({ key: c.slug, title: `Recettes populaires : ${c.name}`, items: (recipes ?? []).filter((r) => r.country?.slug === c.slug) })),
        { key: "autres", title: countries.length ? "Autres recettes" : "Toutes les recettes", items: (recipes ?? []).filter((r) => !r.country) },
      ].filter((g) => g.items.length > 0);

  const tab = (active: boolean) =>
    `inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border-2 px-4 text-sm font-extrabold ${active ? "border-brand-red bg-brand-red text-white" : "border-line bg-white hover:bg-black/5"}`;

  return (
    <>
      {recipes === null && <p role="status" className="mt-8 rounded-lg border border-line bg-white p-4 text-sm">Les recettes sont momentanément indisponibles. Réessayez dans un instant.</p>}
      {recipes?.length === 0 && <p className="mt-8 rounded-lg border border-line bg-white p-4 text-sm">Les premières recettes arrivent bientôt.</p>}

      {countries.length > 0 && (
        <nav aria-label="Recettes par pays" className="mt-6 flex gap-2 overflow-x-auto pb-1">
          <Link href="/recettes" aria-current={!selected ? "page" : undefined} className={tab(!selected)}>Tous les pays</Link>
          {countries.map((c) => (
            <Link key={c.slug} href={`/recettes?pays=${c.slug}`} aria-current={selected?.slug === c.slug ? "page" : undefined} className={tab(selected?.slug === c.slug)}>
              {c.name}
            </Link>
          ))}
        </nav>
      )}

      {groups.map((g) => (
        <section key={g.key} aria-labelledby={`g-${g.key}`} className="mt-9">
          <h2 id={`g-${g.key}`} className="mb-4 text-xl font-extrabold">{g.title}</h2>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {g.items.map((r) => (
              <li key={r.slug} className="grid"><RecipeCard recipe={r} /></li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
