import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { fetchCategories } from "@/lib/api/content";
import { fetchProductPage } from "@/lib/api/products";
import { groupAisles } from "@/lib/catalog/aisles";
import { Pagination } from "./Pagination";

/** Liste de produits d'un rayon et/ou d'une recherche, lue dans l'API (aucune donnée de remplacement). */
export async function ProductResults({ term, categorySlug, page = 1 }: { term: string; categorySlug?: string; page?: number }) {
  const [result, categories] = await Promise.all([
    fetchProductPage({ q: term || undefined, category: categorySlug, page, perPage: PER_PAGE }),
    fetchCategories(),
  ]);
  const products = result?.products ?? null;

  const category = categorySlug ? categories?.find((c) => c.slug === categorySlug) : undefined;
  // Sous-catégories du grand rayon courant (le rayon lui-même, ou le parent de la sous-catégorie affichée).
  const aisle = category?.parentId ? categories?.find((c) => c.id === category.parentId) : category;
  const subCategories = aisle ? (categories ?? []).filter((c) => c.parentId === aisle.id) : [];
  const title = term ? `Résultats pour « ${term} »` : (category?.name ?? "Tous nos produits");

  return (
    <>
      <h1 className="text-[26px] font-extrabold sm:text-[32px]">{title}</h1>
      {result && result.total > 0 && (
        <p className="mt-1 text-sm text-muted">
          {result.total} produit{result.total > 1 ? "s" : ""} · page {result.page} sur {result.lastPage}
        </p>
      )}

      {categories && categories.length > 0 && (
        <nav aria-label="Rayons" className="scroll-row -mx-[14px] mt-4 flex gap-2 overflow-x-auto px-[14px] pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          <Link href="/aisles" className={chip(!categorySlug)}>
            Tout
          </Link>
          {groupAisles(categories).map(({ category: c }) => (
            <Link key={c.slug} href={`/aisles/${c.slug}`} className={chip(c.slug === categorySlug || c.id === category?.parentId)}>
              {c.name}
            </Link>
          ))}
        </nav>
      )}

      {subCategories.length > 0 && (
        <nav aria-label={`Sous-catégories de ${aisle?.name}`} className="scroll-row -mx-[14px] mt-2 flex gap-2 overflow-x-auto px-[14px] pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
          {subCategories.map((c) => (
            <Link key={c.slug} href={`/aisles/${c.slug}`} className={subChip(c.slug === categorySlug)}>
              {c.name}
            </Link>
          ))}
        </nav>
      )}

      {products === null ? (
        <p role="status" className="mt-6 rounded-lg border border-line bg-white p-3 text-sm">
          Le catalogue est momentanément indisponible. Réessayez dans un instant.
        </p>
      ) : products.length === 0 ? (
        <p className="mt-6 text-muted">Aucun produit ne correspond à votre recherche.</p>
      ) : (
        <ul className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
          {products.map((product) => (
            <li key={product.id} className="flex justify-center [&>article]:w-full">
              <ProductCard product={product} />
            </li>
          ))}
        </ul>
      )}

      {result && (
        <Pagination
          page={result.page}
          lastPage={result.lastPage}
          basePath={categorySlug ? `/aisles/${categorySlug}` : "/aisles"}
          params={term ? { q: term } : {}}
        />
      )}
    </>
  );
}

const PER_PAGE = 20;

const chip = (on: boolean) =>
  `inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border px-4 text-[13px] font-bold ${on ? "border-brand-green bg-brand-green text-white" : "border-line bg-white hover:border-brand-green"}`;
const subChip = (on: boolean) =>
  `inline-flex min-h-11 shrink-0 items-center whitespace-nowrap rounded-full border px-3.5 text-xs font-semibold ${on ? "border-brand-green bg-[#e6f5ea] text-brand-green" : "border-line bg-white text-muted hover:border-brand-green"}`;
