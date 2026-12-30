"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { browserApi } from "@/lib/api/client";

/** Pas d'interruption pendant un paiement ou une réinitialisation de mot de passe. */
const QUIET_PATHS = ["/checkout", "/reset-password"];

const TYPES = [
  ["tabaski", "Tabaski"],
  ["ramadan", "Ramadan"],
  ["bapteme", "Baptême"],
  ["mariage", "Mariage"],
  ["anniversaire", "Anniversaire"],
  ["autre", "Autre"],
] as const;
type EventType = (typeof TYPES)[number][0];
const SHORTCUTS: EventType[] = ["tabaski", "ramadan", "bapteme", "autre"];

const field =
  "mt-0.5 h-10 w-full rounded-lg border border-[#8d8a6e]/60 bg-transparent px-2 py-1.5 text-base sm:px-3 text-[#0f2e1c] outline-none placeholder:text-[#0f2e1c]/45 focus:border-[#0f2e1c] sm:text-sm";
const label = "block min-w-0 text-xs sm:text-[13px] font-extrabold text-[#0f2e1c]";

/** Date du jour au format AAAA-MM-JJ, dans le fuseau du visiteur. */
function today(): string {
  const d = new Date();
  return new Date(d.getTime() - d.getTimezoneOffset() * 60_000).toISOString().slice(0, 10);
}

/** Pop-up d'arrivée sur la vitrine : demande de rappel pour le menu d'un événement. */
export function EventPopup() {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<EventType | "">("");
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const quiet = QUIET_PATHS.some((p) => window.location.pathname.startsWith(p));
    // Le chemin se lit dans le navigateur : la décision se prend après le montage.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!quiet) setOpen(true);
  }, []);

  const dialogRef = useRef<HTMLDialogElement | null>(null);

  // Jamais de défilement : si la fenêtre est trop basse, le pop-up entier est réduit pour y tenir.
  const fit = useCallback(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    dialog.style.zoom = "1";
    const available = window.innerHeight - 24;
    if (dialog.scrollHeight > available) dialog.style.zoom = String(available / dialog.scrollHeight);
  }, []);

  // Le contenu change de hauteur avec le message d'erreur ou de confirmation.
  useEffect(() => {
    if (!open) return;
    fit();
    void document.fonts?.ready.then(fit);
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [open, error, sent, fit]);

  // showModal : arrière-plan inerte, focus retenu dans la fenêtre, touche Échap.
  const show = useCallback((dialog: HTMLDialogElement | null) => {
    dialogRef.current = dialog;
    if (!dialog || dialog.open) return;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }, []);

  // Aucune mémorisation : le pop-up revient à chaque chargement du site (pas à chaque changement de page).
  const close = () => setOpen(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const data = new FormData(event.currentTarget);
    const text = (name: string) => String(data.get(name) ?? "").trim();

    if (!text("name") || !text("phone") || !type || !text("event_date") || !text("guests")) {
      return setError("Renseignez votre nom, votre téléphone, le type, la date et le nombre de personnes.");
    }

    setBusy(true);
    setError(null);
    try {
      const { error: failure, response } = await browserApi().POST("/api/v1/event-requests", {
        body: {
          name: text("name"),
          phone: text("phone"),
          event_type: type,
          event_date: text("event_date"),
          guests: Number(text("guests")),
          budget_eur: text("budget_eur") ? Number(text("budget_eur")) : null,
          details: text("details") || null,
          website: text("website") || null,
        },
      });
      if (!response.ok) {
        const errors = (failure as { errors?: Record<string, string[]> } | undefined)?.errors;
        return setError((response.status === 422 && errors && Object.values(errors)[0]?.[0]) || "Envoi impossible pour le moment. Réessayez dans un instant.");
      }
      setSent(true);
    } catch {
      setError("Envoi impossible pour le moment. Réessayez dans un instant.");
    } finally {
      setBusy(false);
    }
  }

  if (!open) return null;

  return (
    <dialog
      ref={show}
      onClose={close}
      onClick={(e) => e.target === e.currentTarget && close()}
      aria-labelledby="event-popup-title"
      className="m-auto max-h-none w-[min(1040px,calc(100%-24px))] max-w-none overflow-hidden rounded-3xl bg-[#fbf3e2] p-0 text-[#0f2e1c] shadow-2xl backdrop:bg-black/55"
    >
      <button
        type="button"
        onClick={close}
        aria-label="Fermer"
        className="absolute right-3 top-3 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-black/45 text-white hover:bg-black/65"
      >
        <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
          <path d="M6 6l12 12M18 6 6 18" />
        </svg>
      </button>

      <div className="grid grid-cols-1 md:grid-cols-[1.5fr_1fr]">
        <div className="min-w-0 px-4 py-4 sm:px-8">
          <p className="mx-auto w-fit rounded-md bg-brand-red px-3 py-0.5 text-sm font-extrabold uppercase text-white">Marché de Yama</p>
          <h2 id="event-popup-title" className="mt-2 text-center text-xl font-extrabold sm:text-[28px]">
            Un menu pour votre <span className="underline decoration-brand-red decoration-2 underline-offset-8">événement</span>
          </h2>

          {sent ? (
            <div role="status" className="py-12 text-center">
              <p className="text-lg font-extrabold">Merci, votre demande est bien reçue.</p>
              <p className="mt-2">Notre équipe vous rappelle pour composer votre panier.</p>
              <button type="button" onClick={close} className="mt-6 min-h-11 rounded-xl bg-brand-red px-8 font-extrabold text-white hover:bg-brand-red-dark">
                Continuer mes achats
              </button>
            </div>
          ) : (
            <>
              <p className="mt-1.5 text-center text-[13px] leading-5 sm:text-sm">
                Décrivez votre occasion. Notre équipe vous rappelle pour composer votre panier.
              </p>

              <div role="group" aria-label="Occasion" className="mt-3 flex justify-center gap-1.5 sm:gap-3">
                {TYPES.filter(([value]) => SHORTCUTS.includes(value)).map(([value, text]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={type === value}
                    onClick={() => setType(value)}
                    className={`min-h-9 rounded-full border-2 border-[#0f2e1c] px-2.5 text-xs sm:px-6 sm:text-sm font-extrabold ${type === value ? "bg-[#0f2e1c] text-white" : "hover:bg-[#0f2e1c]/5"}`}
                  >
                    {text}
                  </button>
                ))}
              </div>

              <form onSubmit={submit} noValidate className="mt-3">
                <div className="grid grid-cols-2 items-end gap-x-3 gap-y-2 sm:gap-x-5">
                  <label className={label}>Nom<input name="name" autoComplete="name" placeholder="Ex. : Awa Diop" maxLength={120} required className={field} /></label>
                  <label className={label}>Téléphone<input name="phone" type="tel" placeholder="Ex. : 06 12 34 56 78" autoComplete="tel" maxLength={30} required className={field} /></label>
                  <label className={label}>
                    Type d&apos;événement
                    <select name="event_type" value={type} onChange={(e) => setType(e.target.value as EventType | "")} required className={field}>
                      <option value="">Choisissez un type</option>
                      {TYPES.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
                    </select>
                  </label>
                  <label className={label}>Date de l&apos;événement<input name="event_date" type="date" min={today()} required className={field} /></label>
                  <label className={label}>Nombre de personnes<input name="guests" type="number" placeholder="Ex. : 30" inputMode="numeric" min={1} max={10000} required className={field} /></label>
                  <label className={label}>Budget en € (facultatif)<input name="budget_eur" type="number" placeholder="Ex. : 300" inputMode="numeric" min={1} max={1000000} className={field} /></label>
                  <label className={`${label} col-span-2`}>Plats souhaités et précisions<textarea name="details" rows={2} placeholder="Ex. : thiéboudienne, yassa, sans porc" maxLength={2000} className={`${field} scroll-row !h-14 resize-none`} /></label>
                </div>
                {/* Champ piège pour les robots, invisible et hors du parcours clavier. */}
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-[-9999px]" />

                {error && <p role="alert" className="mt-2 rounded-lg bg-brand-red/10 px-3 py-2 text-xs font-bold text-brand-red">{error}</p>}

                <button type="submit" disabled={busy} className="mt-3 min-h-11 w-full rounded-xl bg-brand-red text-lg font-extrabold text-white hover:bg-brand-red-dark disabled:opacity-60">
                  {busy ? "Envoi…" : "Être rappelé"}
                </button>
                <p className="mt-1.5 text-center text-[11px]">Vos coordonnées servent à traiter votre demande.</p>
              </form>
            </>
          )}
        </div>
        <div className="relative hidden md:block">
          <Image src="/banners/evenement.webp" alt="" fill sizes="420px" className="object-cover object-left" />
        </div>
      </div>
    </dialog>
  );
}
