"use client";

import Image from "next/image";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { browserApi } from "@/lib/api/client";

/** Fermé pendant la visite (onglet) ou demande déjà envoyée (durable) : on n'importune plus. */
const CLOSED_KEY = "event-popup-closed";
const SENT_KEY = "event-popup-sent";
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
  "mt-1 min-h-11 w-full rounded-lg border border-[#8d8a6e]/60 bg-transparent px-3 py-2 text-base text-[#0f2e1c] outline-none focus:border-[#0f2e1c] sm:text-sm";
const label = "block text-[13px] font-extrabold text-[#0f2e1c]";

function alreadyDismissed(): boolean {
  try {
    return window.sessionStorage.getItem(CLOSED_KEY) !== null || window.localStorage.getItem(SENT_KEY) !== null;
  } catch {
    return false;
  }
}

function remember(storage: "sessionStorage" | "localStorage", key: string) {
  try {
    window[storage].setItem(key, "1");
  } catch {
    // Stockage indisponible : le choix vaut pour cette page seulement.
  }
}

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
    // Le stockage du navigateur n'existe pas au rendu serveur : la décision se prend après le montage.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (!quiet && !alreadyDismissed()) setOpen(true);
  }, []);

  // showModal : arrière-plan inerte, focus retenu dans la fenêtre, touche Échap.
  const show = useCallback((dialog: HTMLDialogElement | null) => {
    if (!dialog || dialog.open) return;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }, []);

  function close() {
    remember("sessionStorage", CLOSED_KEY);
    setOpen(false);
  }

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
      remember("localStorage", SENT_KEY);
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
      className="m-auto max-h-[calc(100dvh-24px)] w-[min(1040px,calc(100%-24px))] max-w-none overflow-y-auto rounded-3xl bg-[#fbf3e2] p-0 text-[#0f2e1c] shadow-2xl backdrop:bg-black/55"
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

      <div className="grid md:grid-cols-[1.5fr_1fr]">
        <div className="px-5 pb-5 pt-16 sm:px-8 md:py-6">
          <p className="mx-auto w-fit rounded-md bg-brand-red px-4 py-1 text-base font-extrabold uppercase text-white">Marché de Yama</p>
          <h2 id="event-popup-title" className="mt-3 text-center text-2xl font-extrabold sm:text-[32px]">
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
              <p className="mx-auto mt-4 max-w-md text-center leading-6">
                Décrivez votre occasion. Notre équipe vous rappelle pour composer votre panier.
              </p>

              <div role="group" aria-label="Occasion" className="mt-4 flex flex-wrap justify-center gap-2 sm:gap-3">
                {TYPES.filter(([value]) => SHORTCUTS.includes(value)).map(([value, text]) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={type === value}
                    onClick={() => setType(value)}
                    className={`min-h-11 rounded-full border-2 border-[#0f2e1c] px-6 text-sm font-extrabold ${type === value ? "bg-[#0f2e1c] text-white" : "hover:bg-[#0f2e1c]/5"}`}
                  >
                    {text}
                  </button>
                ))}
              </div>

              <form onSubmit={submit} noValidate className="mt-4">
                <div className="grid gap-x-5 gap-y-3 sm:grid-cols-2">
                  <label className={label}>Nom<input name="name" autoComplete="name" maxLength={120} required className={field} /></label>
                  <label className={label}>Téléphone<input name="phone" type="tel" autoComplete="tel" maxLength={30} required className={field} /></label>
                  <label className={label}>
                    Type d&apos;événement
                    <select name="event_type" value={type} onChange={(e) => setType(e.target.value as EventType | "")} required className={field}>
                      <option value="" />
                      {TYPES.map(([value, text]) => <option key={value} value={value}>{text}</option>)}
                    </select>
                  </label>
                  <label className={label}>Date de l&apos;événement<input name="event_date" type="date" min={today()} required className={field} /></label>
                  <label className={label}>Nombre de personnes<input name="guests" type="number" inputMode="numeric" min={1} max={10000} required className={field} /></label>
                  <label className={label}>Budget estimé en € (facultatif)<input name="budget_eur" type="number" inputMode="numeric" min={1} max={1000000} className={field} /></label>
                  <label className={`${label} sm:col-span-2`}>Plats souhaités et précisions<textarea name="details" rows={3} maxLength={2000} className={field} /></label>
                </div>
                {/* Champ piège pour les robots, invisible et hors du parcours clavier. */}
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="absolute left-[-9999px]" />

                {error && <p role="alert" className="mt-3 rounded-lg bg-brand-red/10 p-3 text-sm font-bold text-brand-red">{error}</p>}

                <button type="submit" disabled={busy} className="mt-4 min-h-12 w-full rounded-xl bg-brand-red text-xl font-extrabold text-white hover:bg-brand-red-dark disabled:opacity-60">
                  {busy ? "Envoi…" : "Être rappelé"}
                </button>
                <p className="mt-2 text-center text-xs">Vos coordonnées servent à traiter votre demande.</p>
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
