"use client";

import Link from "next/link";
import { useState } from "react";

export type AisleLink = { slug: string; name: string; children: { slug: string; name: string }[] };

type Props = { aisles: AisleLink[]; activeSlug?: string; activeAisleSlug?: string };

/**
 * Navigation des rayons : liste verticale collante sur grand écran (les sous-catégories se déplient sous le rayon
 * courant), simple bouton « Rayons » qui ouvre un panneau sur mobile. Plus de rangées de pastilles qui s'empilent.
 */
export function AisleNav({ aisles, activeSlug, activeAisleSlug }: Props) {
  const [open, setOpen] = useState(false);
  const current = aisles.find((a) => a.slug === activeAisleSlug)?.name ?? "Tous les rayons";

  const row = (on: boolean) =>
    `flex min-h-11 items-center justify-between gap-2 rounded-xl px-3 text-sm transition ${on ? "bg-brand-green font-bold text-white" : "font-semibold hover:bg-[#eef6f0]"}`;

  return (
    <nav aria-label="Rayons" className="lg:sticky lg:top-24 lg:self-start">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-controls="aisle-list"
        className="flex min-h-12 w-full items-center justify-between gap-3 rounded-2xl border border-line bg-white px-4 text-left shadow-[0_4px_14px_#1a30100a] lg:hidden"
      >
        <span className="min-w-0">
          <span className="block text-[11px] font-semibold uppercase tracking-wide text-muted">Rayon</span>
          <span className="block truncate text-sm font-bold">{current}</span>
        </span>
        <span aria-hidden="true" className={`text-brand-green transition ${open ? "rotate-180" : ""}`}>▾</span>
      </button>

      <div
        id="aisle-list"
        className={`${open ? "block" : "hidden"} mt-2 max-h-[60vh] overflow-y-auto rounded-2xl border border-line bg-white p-2 shadow-soft lg:mt-0 lg:block lg:max-h-[calc(100vh-8rem)]`}
      >
        <p className="hidden px-3 pb-2 pt-1 text-xs font-bold uppercase tracking-wide text-muted lg:block">Rayons</p>
        <ul className="flex flex-col gap-0.5">
          <li>
            <Link href="/aisles" aria-current={!activeSlug ? "page" : undefined} className={row(!activeSlug)}>Tous les produits</Link>
          </li>
          {aisles.map((a) => {
            const isCurrent = a.slug === activeAisleSlug;

            return (
              <li key={a.slug}>
                <Link href={`/aisles/${a.slug}`} aria-current={a.slug === activeSlug ? "page" : undefined} className={row(isCurrent && a.slug === activeSlug)}>
                  <span>{a.name}</span>
                  {a.children.length > 0 && <span aria-hidden="true" className={`text-xs ${isCurrent && a.slug === activeSlug ? "" : "text-muted"}`}>{isCurrent ? "−" : "+"}</span>}
                </Link>
                {isCurrent && a.children.length > 0 && (
                  <ul className="my-1 ml-4 flex flex-col gap-0.5 border-l-2 border-[#d6ebdc] pl-2">
                    {a.children.map((c) => (
                      <li key={c.slug}>
                        <Link
                          href={`/aisles/${c.slug}`}
                          aria-current={c.slug === activeSlug ? "page" : undefined}
                          className={`flex min-h-10 items-center rounded-lg px-3 text-[13px] ${c.slug === activeSlug ? "bg-[#e6f5ea] font-bold text-brand-green" : "text-muted hover:bg-[#eef6f0] hover:text-black"}`}
                        >
                          {c.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
