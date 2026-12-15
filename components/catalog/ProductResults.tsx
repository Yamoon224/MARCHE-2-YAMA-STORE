import { ProductCard } from "@/components/ProductCard";
import { fetchCategories, fetchCountries } from "@/lib/api/content";
import { fetchProductPage } from "@/lib/api/products";
import { groupAisles } from "@/lib/catalog/aisles";
import { AisleNav } from "./AisleNav";
import { Pagination } from "./Pagination";

/** Liste de produits d'un rayon et/ou d'une recherche, lue dans l'API (aucune donnée de remplacement). */
export async function ProductResults({ term, categorySlug, countrySlug, page = 1 }: { term: string; categorySlug?: string; countrySlug?: string; page?: number }) {
  const [result, categories, countries] = await Promise.all([
    fetchProductPage({ q: term || undefined, category: categorySlug, country: countrySlug, page, perPage: PER_PAGE }),
    fetchCategories(),
    countrySlug ? fetchCountries() : Promise.resolve(null),
  ]);
  const products = result?.products ?? null;

  const category = categorySlug ? categories?.find((c) => c.slug === categorySlug) : undefined;
  // Grand rayon courant (le rayon lui-même, ou le parent de la sous-catégorie affichée) : c'est lui qui se déplie.
  const aisle = category?.parentId ? categories?.find((c) => c.id === category.parentId) : category;
  const country = countrySlug ? countries?.find((c) => c.slug === countrySlug) : undefined;
  const title = term ? `Résultats pour « ${term} »` : (country ? `Spécialités : ${country.name}` : (category?.name ?? "Tous nos produits"));

  return (
    <>
      <h1 className="text-[26px] font-extrabold sm:text-[32px]">{title}</h1>
      {result && result.total > 0 && (
        <p className="mt-1 text-sm text-muted">
          {result.total} produit{result.total > 1 ? "s" : ""} · page {result.page} sur {result.lastPage}
        </p>
      )}

<div className="mt-5 lg:grid lg:grid-cols-[250px_minmax(0,1fr)] lg:items-start lg:gap-8">
      {categories && categories.length > 0 && (
        <AisleNav
          aisles={groupAisles(categories).map(({ category: c, children }) => ({ slug: c.slug, name: c.name, children: children.map((k) => ({ slug: k.slug, name: k.name })) }))}
          activeSlug={categorySlug}
          activeAisleSlug={aisle?.slug}
        />
      )}

      <div className="mt-5 min-w-0 lg:mt-0">
      {products === null ? (
        <p role="status" className="rounded-lg border border-line bg-white p-3 text-sm">
          Le catalogue est momentanément indisponible. Réessayez dans un instant.
        </p>
      ) : products.length === 0 ? (
        <p className="text-muted">Aucun produit ne correspond à votre recherche.</p>
      ) : (
        <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 xl:grid-cols-4">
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
          params={{ ...(term ? { q: term } : {}), ...(countrySlug ? { country: countrySlug } : {}) }}
        />
      )}
      </div>
      </div>
    </>
  );
}

const PER_PAGE = 20;
