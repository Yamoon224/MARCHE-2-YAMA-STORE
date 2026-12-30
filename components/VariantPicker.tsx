import Link from "next/link";
import { formatUnitPrice } from "@/lib/format";
import type { ProductVariant } from "@/lib/catalog/types";

/** « Choisissez votre format » : chaque format est une fiche à part (prix et stock propres), la fiche courante est mise en avant. */
export function VariantPicker({ variants, currentSlug }: { variants: ProductVariant[]; currentSlug: string }) {
  if (variants.length < 2) return null;

  return (
    <fieldset className="w-full">
      <legend className="mb-2 text-sm font-extrabold">Choisissez votre format</legend>
      <ul className="flex flex-wrap gap-2">
        {variants.map((v) => {
          const current = v.slug === currentSlug;
          return (
            <li key={v.slug}>
              <Link
                href={`/products/${v.slug}`}
                scroll={false}
                aria-current={current ? "true" : undefined}
                className={`flex min-h-12 flex-col justify-center rounded-xl border-2 px-4 py-1.5 text-sm transition ${
                  current ? "border-brand-red bg-[#fff1f2] font-extrabold" : "border-[#d9ded6] bg-white hover:border-[#154d2b]"
                }`}
              >
                <span>{v.label}</span>
                <span className="text-xs text-muted">{formatUnitPrice(v.priceMinor, v.saleUnit)} {v.unit}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </fieldset>
  );
}
