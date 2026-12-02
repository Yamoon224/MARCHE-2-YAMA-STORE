"use client";

import { useState } from "react";
import Link from "next/link";
import { groupAisles } from "@/lib/catalog/aisles";
import type { Category } from "@/lib/catalog/types";
import { ImageWithFallback } from "./ImageWithFallback";
import { SectionHead } from "./SectionHead";

/** Rayons affichés d'emblée (multiple de 2, 3 et 4 : la dernière ligne reste pleine quelle que soit la grille). */
const INITIAL_COUNT = 12;

export function CategoryGrid({ categories }: { categories: Category[] }) {
  const [expanded, setExpanded] = useState(false);
  const aisles = groupAisles(categories);
  if (aisles.length === 0) return null;

  const visible = expanded ? aisles : aisles.slice(0, INITIAL_COUNT);

  return (
    <section id="categories" className="mx-auto mb-8 mt-10 w-[min(1200px,calc(100%-22px))] sm:mt-[54px] sm:w-[min(1200px,calc(100%-44px))]" aria-labelledby="categories-titre">
      <SectionHead
        id="categories-titre"
        title="Nos catégories"
        subtitle="Tout ce qu’il faut pour retrouver les saveurs du pays."
        href="/aisles"
        linkLabel="Voir les produits →"
      />
      <ul className="grid grid-cols-2 gap-2.5 min-[420px]:grid-cols-3 sm:grid-cols-4 sm:gap-[15px]">
        {visible.map(({ category: c, children }) => (
          <li key={c.slug}>
            <Link
              href={`/aisles/${c.slug}`}
              className="block rounded-[15px] border border-line bg-white px-1.5 pb-2.5 pt-2 text-center shadow-[0_4px_14px_#1a30100a] transition hover:-translate-y-1.5 hover:border-[#b9dfc3] hover:shadow-soft sm:rounded-[19px] sm:px-[9px] sm:pb-[13px] sm:pt-2.5"
            >
              {c.imageUrl ? (
                <ImageWithFallback src={c.imageUrl} className="mb-2.5 h-[83px] w-full rounded-[10px] sm:h-[110px] sm:rounded-[13px]" />
              ) : (
                <span
                  aria-hidden="true"
                  className="mb-2.5 grid h-[83px] w-full place-items-center rounded-[10px] bg-gradient-to-br from-[#fff0d5] to-[#f3d49b] text-4xl sm:h-[110px] sm:rounded-[13px]"
                >
                  {c.icon ?? "🛒"}
                </span>
              )}
              <b className="block text-xs leading-tight sm:text-[13px]">{c.name}</b>
              {children.length > 0 && (
                <span className="mt-1 line-clamp-2 block text-[10px] leading-snug text-muted sm:text-[11px]">{children.map((k) => k.name).join(" · ")}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
      {aisles.length > INITIAL_COUNT && (
        <div className="mt-5 text-center">
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            aria-expanded={expanded}
            className="rounded-full border border-[#b9dfc3] bg-white px-6 py-2.5 text-sm font-semibold text-[#0b6b2c] transition hover:bg-[#f0f8f2]"
          >
            {expanded ? "Voir moins" : `Voir plus (${aisles.length - INITIAL_COUNT})`}
          </button>
        </div>
      )}
    </section>
  );
}
