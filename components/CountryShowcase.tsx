"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { Country, Product } from "@/lib/catalog/types";
import { ProductCard } from "./ProductCard";

/** Pays sélectionné par défaut (le premier de la liste s'il n'est pas disponible). */
const DEFAULT_COUNTRY = "cote-d-ivoire";

type Entry = { country: Country; products: Product[] };

function Flag({ country, className }: { country: Country; className: string }) {
  return country.flagUrl ? (
    // eslint-disable-next-line @next/next/no-img-element -- drapeau fourni par le backoffice
    <img src={country.flagUrl} alt="" loading="lazy" className={`object-contain ${className}`} />
  ) : (
    <span aria-hidden="true" className={`grid place-items-center bg-[#f4ecd9] text-xl ${className}`}>🌍</span>
  );
}

/** « Spécialités par pays » : onglets par pays, bandeau du pays et produits à faire défiler. */
export function CountryShowcase({ entries }: { entries: Entry[] }) {
  const [active, setActive] = useState(() => Math.max(0, entries.findIndex((e) => e.country.slug === DEFAULT_COUNTRY)));
  const scroller = useRef<HTMLUListElement>(null);

  if (entries.length === 0) return null;

  const { country, products } = entries[Math.min(active, entries.length - 1)];
  const scrollBy = (dir: 1 | -1) => scroller.current?.scrollBy({ left: dir * (scroller.current.clientWidth * 0.8), behavior: "smooth" });

  return (
    <section aria-labelledby="pays-titre" className="mx-auto my-8 w-[min(1200px,calc(100%-22px))] sm:my-10 sm:w-[min(1200px,calc(100%-44px))]">
      <h2 id="pays-titre" className="sr-only">Spécialités par pays</h2>

      <div role="tablist" aria-label="Pays" className="mb-4 flex gap-1 overflow-x-auto pb-1 sm:justify-center">
        {entries.map((e, i) => (
          <button
            key={e.country.id}
            type="button"
            role="tab"
            id={`pays-tab-${e.country.slug}`}
            aria-selected={i === active}
            aria-controls="pays-panneau"
            onClick={() => setActive(i)}
            className="flex min-h-11 w-[112px] shrink-0 flex-col items-center gap-1 rounded-xl px-2 py-2 text-center"
          >
            <Flag country={e.country} className={`h-14 w-14 rounded-full border-2 bg-white p-1 shadow-soft ${i === active ? "border-brand-red" : "border-transparent"}`} />
            <span className={`text-[13px] leading-tight ${i === active ? "font-extrabold" : "font-bold"}`}>{e.country.name}</span>
            <span className="text-[11px] text-muted">{e.country.productsCount} produit{e.country.productsCount > 1 ? "s" : ""}</span>
          </button>
        ))}
      </div>

      <div
        id="pays-panneau"
        role="tabpanel"
        aria-labelledby={`pays-tab-${country.slug}`}
        className="rounded-[22px] border-t-4 border-brand-red bg-white p-4 shadow-soft sm:p-6"
      >
        <div className="flex items-center gap-4">
          <Flag country={country} className="h-20 w-24 shrink-0 rounded-xl bg-white shadow-soft sm:h-24 sm:w-32" />
          <div className="min-w-0">
            {country.eyebrow && <span className="inline-block rounded-md bg-[#ffdc37] px-2.5 py-0.5 text-sm font-extrabold text-[#154d2b]">{country.eyebrow}</span>}
            <h3 className="mt-1.5 text-xl font-extrabold sm:text-2xl">{country.title || `Les saveurs : ${country.name}`}</h3>
            {country.subtitle && <p className="mt-1 text-sm text-muted">{country.subtitle}</p>}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3">
          <p className="text-xs font-bold text-muted">Faites défiler pour voir les produits →</p>
          <div className="hidden gap-2 sm:flex">
            <button type="button" aria-label="Produits précédents" onClick={() => scrollBy(-1)} className="h-10 w-10 rounded-full border border-line bg-white hover:bg-black/5">‹</button>
            <button type="button" aria-label="Produits suivants" onClick={() => scrollBy(1)} className="h-10 w-10 rounded-full border-2 border-[#154d2b] bg-white hover:bg-black/5">›</button>
          </div>
        </div>

        <ul ref={scroller} className="mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-3">
          {products.map((p) => (
            <li key={p.id} className="flex w-[165px] shrink-0 snap-start sm:w-[200px] [&>article]:w-full">
              <ProductCard product={p} />
            </li>
          ))}
        </ul>

        <div className="mt-2 text-center">
          <Link
            href={`/aisles?country=${country.slug}`}
            className="inline-flex min-h-11 items-center rounded-full border-2 border-[#154d2b] px-6 font-extrabold text-[#154d2b] hover:bg-[#154d2b]/5"
          >
            Un clic ! Retrouvez tous les produits ({country.productsCount})
          </Link>
        </div>
      </div>
    </section>
  );
}
