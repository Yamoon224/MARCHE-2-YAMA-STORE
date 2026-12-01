import { SHOP } from "@/lib/shop";

/** Rappel du retrait gratuit en magasin (panier). */
export function PickupNotice() {
  return (
    <aside className="rounded-2xl border border-[#b9dfc3] bg-[#f0faf2] p-4 text-sm">
      <p className="font-extrabold text-brand-green">🏬 Retrait gratuit en magasin</p>
      <p className="mt-1">{SHOP.address}</p>
      {SHOP.hours.length > 0 && <p className="mt-1 text-muted">{SHOP.hours.join(" · ")}</p>}
      <a href={SHOP.routeUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-bold text-brand-red underline">
        Voir l&apos;itinéraire →
      </a>
    </aside>
  );
}
