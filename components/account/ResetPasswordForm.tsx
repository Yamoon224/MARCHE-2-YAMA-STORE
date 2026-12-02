"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";
import { PasswordInput } from "@/components/PasswordInput";
import { extractApiError } from "@/lib/checkout/checkout";
import { PASSWORD_PROBLEM_TEXT, passwordProblem } from "@/lib/password";

const card = "mx-auto flex max-w-sm flex-col gap-4 rounded-[18px] border border-line bg-white p-5 shadow-soft sm:p-6";
const field = "mt-1 min-h-11 w-full rounded-lg border border-black/20 bg-white px-3 py-2 outline-none focus:border-brand-green";

/** Étape 2 : la page qu'ouvre le lien reçu par e-mail (jeton et adresse sont dans l'URL). */
export function ResetPasswordForm({ token, email }: { token: string; email: string }) {
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const data = new FormData(event.currentTarget);
    const password = String(data.get("password") ?? "");
    const confirmation = String(data.get("confirmation") ?? "");
    const problem = passwordProblem(password, confirmation);

    if (problem) return setError(PASSWORD_PROBLEM_TEXT[problem]);

    setBusy(true);

    try {
      const response = await fetch("/api/session/reset-password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, email, password, password_confirmation: confirmation }),
      });

      if (response.ok) setDone(true);
      else setError(extractApiError(await response.json().catch(() => null), "Le mot de passe n’a pas pu être changé. Réessayez."));
    } catch {
      setError("Service momentanément indisponible. Réessayez.");
    } finally {
      setBusy(false);
    }
  }

  const retry = <Link href="/forgot-password" className="text-brand-green underline">Demander un nouveau lien</Link>;

  return (
    <div className={card}>
      <h1 className="text-[26px] font-extrabold">Nouveau mot de passe</h1>

      {done ? (
        <div role="status" className="flex flex-col gap-4 text-sm">
          <p className="rounded-lg bg-brand-green/10 p-4">Votre mot de passe a été changé. Vous pouvez maintenant vous connecter.</p>
          <Link href="/login" className="min-h-12 rounded-full bg-brand-red py-3 text-center font-extrabold text-white hover:bg-brand-red-dark">Se connecter</Link>
        </div>
      ) : token === "" || email === "" ? (
        <p className="text-sm text-black/70">Ce lien est incomplet. Utilisez le lien reçu par e-mail, ou {retry}.</p>
      ) : (
        <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
          <p className="text-sm text-black/70">{email}</p>
          <label className="text-sm font-medium">
            Nouveau mot de passe
            <PasswordInput name="password" placeholder="8 caractères minimum" required minLength={8} autoComplete="new-password" className={field} />
            <span className="mt-1 block text-xs font-normal text-black/60">Au moins une lettre et un chiffre.</span>
          </label>
          <label className="text-sm font-medium">
            Confirmer le mot de passe
            <PasswordInput name="confirmation" placeholder="Retapez le mot de passe" required minLength={8} autoComplete="new-password" className={field} />
          </label>
          {error && <p role="alert" className="rounded-lg bg-brand-red/10 p-3 text-sm text-brand-red">{error} {retry}</p>}
          <button type="submit" disabled={busy} className="min-h-12 rounded-full bg-brand-red py-3 font-extrabold text-white hover:bg-brand-red-dark disabled:opacity-60">
            {busy ? "Patientez…" : "Changer le mot de passe"}
          </button>
        </form>
      )}
    </div>
  );
}
