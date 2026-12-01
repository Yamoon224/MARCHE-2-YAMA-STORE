const ADDRESS = "22 rue de Paris, 94220 Charenton-le-Pont";
const ROUTE = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(ADDRESS)}`;

/** Rappel du retrait gratuit en magasin (panier). Les horaires sont à confirmer côté boutique. */
export function PickupNotice() {
  return (
    <aside className="rounded-2xl border border-[#b9dfc3] bg-[#f0faf2] p-4 text-sm">
      <p className="font-extrabold text-brand-green">🏬 Retrait gratuit en magasin</p>
      <p className="mt-1">{ADDRESS}</p>
      <a href={ROUTE} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block font-bold text-brand-red underline">
        Voir l&apos;itinéraire →
      </a>
    </aside>
  );
}
