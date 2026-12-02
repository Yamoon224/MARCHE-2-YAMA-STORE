"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { extractApiError } from "@/lib/checkout/checkout";

const card = "mx-auto flex max-w-sm flex-col gap-4 rounded-[18px] border border-line bg-white p-5 shadow-soft sm:p-6";
const field = "mt-1 min-h-11 w-full rounded-lg border border-black/20 bg-white px-3 py-2 outline-none focus:border-brand-green";

/** Étape 1 : l'adresse e-mail. La réponse ne dit jamais si un compte existe. */
export function ForgotPasswordForm() {
  const [busy, setBusy] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setBusy(true);

    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim();

    try {
      const response = await fetch("/api/session/forgot-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (response.ok) setSent(true);
      else setError(extractApiError(await response.json().catch(() => null), "L'envoi a échoué. Vérifiez l'adresse et réessayez."));
    } catch {
      setError("Service momentanément indisponible. Réessayez.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={card}>
      <h1 className="text-[26px] font-extrabold">Mot de passe oublié</h1>

      {sent ? (
        <div role="status" className="flex flex-col gap-2 rounded-lg bg-brand-green/10 p-4 text-sm">
          <p>Si un compte correspond à cette adresse, un e-mail de réinitialisation vient d’être envoyé. Le lien est valable une heure.</p>
          <p className="text-black/60">Pensez à regarder dans vos courriers indésirables.</p>
        </div>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
          <p className="text-sm text-black/70">Saisissez l’adresse e-mail de votre compte : nous vous envoyons un lien pour choisir un nouveau mot de passe.</p>
          <label className="text-sm font-medium">
            Adresse e-mail
            <input name="email" type="email" required autoComplete="email" placeholder="awa@exemple.com" className={field} />
          </label>
          {error && <p role="alert" className="rounded-lg bg-brand-red/10 p-3 text-sm text-brand-red">{error}</p>}
          <button type="submit" disabled={busy} className="min-h-12 rounded-full bg-brand-red py-3 font-extrabold text-white hover:bg-brand-red-dark disabled:opacity-60">
            {busy ? "Patientez…" : "Envoyer le lien"}
          </button>
        </form>
      )}

      <Link href="/login" className="min-h-11 text-center text-sm text-brand-green hover:underline">Retour à la connexion</Link>
    </div>
  );
}
