"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const KEY = "cookie-consent";
export const COOKIE_PREFS_EVENT = "cookie-preferences:open";

export type CookieChoice = "accepted" | "refused";

/** Choix mémorisé du visiteur, ou `null` s'il n'a pas encore répondu (à consulter avant tout traceur non essentiel). */
export function readCookieChoice(): CookieChoice | null {
  try {
    const value = window.localStorage.getItem(KEY);
    return value === "accepted" || value === "refused" ? value : null;
  } catch {
    return null;
  }
}

/**
 * Bandeau cookies : Accepter et Refuser ont le même poids visuel. Les cookies strictement nécessaires
 * (session, panier) ne dépendent pas du choix ; celui-ci ne concerne que les traceurs facultatifs.
 */
export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const show = () => setOpen(true);
    if (readCookieChoice() === null) show();
    window.addEventListener(COOKIE_PREFS_EVENT, show);
    return () => window.removeEventListener(COOKIE_PREFS_EVENT, show);
  }, []);

  const choose = (choice: CookieChoice) => {
    try {
      window.localStorage.setItem(KEY, choice);
    } catch {
      // Stockage indisponible : le choix vaut pour cette visite seulement.
    }
    window.dispatchEvent(new CustomEvent("cookie-consent:change", { detail: choice }));
    setOpen(false);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-title"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-[760px] rounded-2xl border border-[#edf0eb] bg-white p-4 shadow-[0_12px_40px_#0003] sm:p-5"
    >
      <p id="cookie-title" className="font-display text-base font-extrabold text-[#154d2b]">Cookies</p>
      <p className="mt-1 text-sm leading-6 text-[#26332a]">
        Nous utilisons des cookies nécessaires au fonctionnement du site (panier, session). Avec votre accord, nous pourrons aussi en
        utiliser pour améliorer le site. Vous pouvez changer d&apos;avis à tout moment. En savoir plus dans notre{" "}
        <Link href="/confidentialite" className="font-bold underline">politique de confidentialité</Link>.
      </p>
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={() => choose("refused")}
          className="min-h-11 rounded-full border-2 border-[#154d2b] px-6 font-extrabold text-[#154d2b] hover:bg-[#154d2b]/5"
        >
          Refuser
        </button>
        <button
          type="button"
          onClick={() => choose("accepted")}
          className="min-h-11 rounded-full border-2 border-brand-red bg-brand-red px-6 font-extrabold text-white hover:bg-brand-red-dark"
        >
          Accepter
        </button>
      </div>
    </div>
  );
}

/** Lien du pied de page pour rouvrir le bandeau. */
export function CookiePreferencesButton({ className }: { className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(COOKIE_PREFS_EVENT))}>
      Gérer les cookies
    </button>
  );
}
