/** Nom du pays précédé de son drapeau, à la hauteur du texte. */
export function CountryLabel({ name, flagUrl }: { name: string; flagUrl?: string | null }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      {flagUrl && (
        // eslint-disable-next-line @next/next/no-img-element -- drapeau fourni par le backoffice
        <img src={flagUrl} alt="" className="h-[1em] w-auto shrink-0 rounded-[2px] object-contain" />
      )}
      {name}
    </span>
  );
}
