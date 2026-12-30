import type { Metadata } from "next";
import { connection } from "next/server";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { ProductCard } from "@/components/ProductCard";
import { ProductGallery } from "@/components/ProductGallery";
import { VariantPicker } from "@/components/VariantPicker";
import { fetchCategories, fetchCountries } from "@/lib/api/content";
import { fetchProduct, fetchRelatedProducts, lookupProduct } from "@/lib/api/products";
import { formatUnitPrice } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

type Params = Promise<{ slug: string }>;

/** Titre, description et image de partage propres à chaque fiche (lus dans l'API). */
export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const product = await fetchProduct(slug);
  if (!product) return { title: "Produit introuvable - Marché de Yama", robots: { index: false } };

  const title = `${product.name} - Marché de Yama`;
  const description =
    product.description?.trim() ||
    `${product.name} à ${formatUnitPrice(product.priceMinor, product.saleUnit)} ${product.unit}. Retrait gratuit en boutique à Charenton-le-Pont.`;
  const image = galleryOf(product)[0];
  const path = `/products/${product.slug}`;

  return {
    ...pageMetadata(title, description, path),
    openGraph: { title, description, url: path, type: "website", ...(image ? { images: [{ url: image, alt: product.name }] } : {}) },
    twitter: { card: image ? "summary_large_image" : "summary", title, description, ...(image ? { images: [image] } : {}) },
  };
}

/** Marqueur : indique que les métadonnées dépendent de données lues à la demande. */
async function DynamicMarker() {
  await connection();
  return null;
}

export default function ProductPage({ params }: { params: Params }) {
  return (
    <main className="mx-auto w-[min(1200px,calc(100%-28px))] py-5 sm:py-8">
      <Suspense fallback={<p className="text-muted">Chargement du produit…</p>}>
        <Detail params={params} />
      </Suspense>
      <Suspense>
        <DynamicMarker />
      </Suspense>
    </main>
  );
}

async function Detail({ params }: { params: Params }) {
  await connection();
  const { slug } = await params;
  const [lookup, categories, related, countries] = await Promise.all([lookupProduct(slug), fetchCategories(), fetchRelatedProducts(slug), fetchCountries()]);

  if (lookup.status === "missing") notFound();
  // API injoignable : message d'indisponibilité plutôt qu'une fausse page 404 (qui ferait désindexer la fiche).
  if (lookup.status === "down") {
    return (
      <p role="status" className="rounded-lg border border-line bg-white p-4 text-sm">
        Cette fiche est momentanément indisponible. Réessayez dans un instant.
      </p>
    );
  }
  const { product } = lookup;

  const country = product.countryId ? countries?.find((c) => c.id === product.countryId) : undefined;
  const category = categories?.find((c) => c.id === product.categoryId);
  const promo = product.oldPriceMinor && product.oldPriceMinor > product.priceMinor;

  const images = galleryOf(product);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description || undefined,
    image: images.length ? images : undefined,
    sku: String(product.id),
    category: category?.name,
    offers: {
      "@type": "Offer",
      url: `${siteUrl()}/products/${product.slug}`,
      priceCurrency: "EUR",
      price: product.saleUnit === "g" ? (product.priceMinor / 100000).toFixed(5) : (product.priceMinor / 100).toFixed(2),
      availability: product.soldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
      itemCondition: "https://schema.org/NewCondition",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Fil d'Ariane" className="mb-3 text-[13px] leading-6 text-muted sm:mb-4">
        <Link href="/" className="hover:underline">Accueil</Link> ›{" "}
        {category ? (
          <>
            <Link href={`/aisles/${category.slug}`} className="hover:underline">{category.name}</Link> ›{" "}
          </>
        ) : null}
        <span aria-current="page">{product.name}</span>
      </nav>
      <section className="grid gap-5 md:grid-cols-2 md:gap-8">
        <ProductGallery images={galleryOf(product)} name={product.name} />
        <div className="flex flex-col items-start gap-3">
          <h1 className="text-[clamp(28px,3.4vw,40px)] font-extrabold">{product.name}</h1>
          {country && (
            <Link href={`/aisles?country=${country.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#f4ecd9] px-3.5 text-sm font-bold hover:bg-[#ecdfc0]">
              Spécialité : {country.name}
            </Link>
          )}
          <p className="font-display text-[28px] font-extrabold text-brand-red sm:text-3xl">
            {formatUnitPrice(product.priceMinor, product.saleUnit)} <span className="text-base font-normal text-muted">{product.unit}</span>
            {promo && <s className="ml-3 text-lg font-normal text-muted">{formatUnitPrice(product.oldPriceMinor!, product.saleUnit)}</s>}
          </p>
          {product.variants && <VariantPicker variants={product.variants} currentSlug={product.slug} />}
          {product.description && <p className="max-w-[60ch] whitespace-pre-line text-[#444b44]">{product.description}</p>}
          <div className="w-full sm:max-w-60">
            <AddToCartButton product={product} />
          </div>
          <ul className="mt-3 grid gap-1.5 text-sm text-muted">
            <li>🏬 Retrait gratuit en magasin (livraison bientôt disponible)</li>
            <li>💳 Carte Visa / Mastercard ou espèces au retrait</li>
          </ul>
        </div>
      </section>
      {related.length > 0 && (
        <section aria-labelledby="related-title" className="mt-10">
          <h2 id="related-title" className="mb-4 text-2xl font-extrabold">Souvent achetés ensemble</h2>
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4">
            {related.map((p) => (
              <li key={p.id} className="flex justify-center [&>article]:w-full">
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
    </>
  );
}

/** Photos à montrer : la galerie si l'API en fournit, sinon la seule image de couverture. */
function galleryOf(product: { images?: string[]; imageUrl?: string | null }): string[] {
  const list = product.images?.filter(Boolean) ?? [];
  if (list.length > 0) return list;
  return product.imageUrl ? [product.imageUrl] : [];
}
