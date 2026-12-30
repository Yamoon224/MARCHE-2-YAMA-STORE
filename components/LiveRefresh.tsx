"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";

const URL = "/api/backend/api/v1/storefront-version";
export const POLL_MS = 5000;

/**
 * Rafraîchit la vitrine quand le backoffice modifie son contenu. Seules les données serveur sont rechargées :
 * la saisie en cours, le panier et la position de défilement sont conservés.
 */
export function LiveRefresh() {
  const router = useRouter();

  useEffect(() => {
    let known: string | null = null;
    let busy = false;

    async function check() {
      // Onglet en arrière-plan : aucune requête, la vérification se fait à son retour.
      if (busy || document.visibilityState === "hidden") return;
      busy = true;
      try {
        const response = await fetch(URL, { cache: "no-store" });
        if (!response.ok) return;
        const { version } = (await response.json()) as { version: string };
        if (known !== null && version !== known) router.refresh();
        known = version;
      } catch {
        // API injoignable : on réessaie au prochain passage.
      } finally {
        busy = false;
      }
    }

    void check();
    const timer = window.setInterval(check, POLL_MS);
    document.addEventListener("visibilitychange", check);

    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", check);
    };
  }, [router]);

  return null;
}
