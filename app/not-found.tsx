import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page introuvable - Marché de Yama" };

const SHORTCUTS = [
  { href: "/aisles", icon: "🛒", title: "Nos produits", text: "Épices, produits frais, boissons et plus." },
  { href: "/specialites", icon: "🍲", title: "Spécialités", text: "Les plats du pays, avec leurs ingrédients." },
  { href: "/recettes", icon: "📖", title: "Recettes", text: "La préparation, étape par étape." },
  { href: "/tracking", icon: "📦", title: "Suivre ma commande", text: "Voir où en est votre commande." },
  { href: "/contact", icon: "💬", title: "Nous contacter", text: "Une question ? Nous sommes là." },
];

/** Page 404 aux couleurs de la boutique. */
export default function NotFound() {
  return (
    <main className="mx-auto w-[min(1000px,calc(100%-28px))] py-10 sm:py-16">
      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#fff4d3] via-[#ffedc0] to-[#f8dca2] px-6 py-12 text-center shadow-soft sm:px-12 sm:py-16">
        <span aria-hidden="true" className="pointer-events-none absolute -left-10 -top-10 h-40 w-40 rounded-full bg-brand-red/10" />
        <span aria-hidden="true" className="pointer-events-none absolute -bottom-14 -right-8 h-52 w-52 rounded-full bg-brand-green/15" />

        <p aria-hidden="true" className="relative flex items-center justify-center gap-2 font-display text-[88px] font-extrabold leading-none tracking-[-4px] text-brand-red sm:text-[140px]">
          4<span className="inline-block animate-bounce text-[72px] motion-reduce:animate-none sm:text-[116px]">🥘</span>4
        </p>
        <h1 className="relative mt-4 font-display text-2xl font-extrabold text-[#154d2b] sm:text-4xl">Cette page a quitté la marmite</h1>
        <p className="relative mx-auto mt-3 max-w-md text-sm leading-7 text-[#4d4a35] sm:text-base">
          Erreur 404 : l&apos;adresse est introuvable ou la page a été déplacée. Pas d&apos;inquiétude, le marché reste ouvert.
        </p>
        <div className="relative mt-7 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className="inline-flex min-h-12 items-center justify-center rounded-full bg-brand-red px-7 font-extrabold text-white transition hover:bg-brand-red-dark">
            Retour à l&apos;accueil
          </Link>
          <Link href="/aisles" className="inline-flex min-h-12 items-center justify-center rounded-full border-2 border-[#154d2b] px-7 font-extrabold text-[#154d2b] transition hover:bg-[#154d2b]/5">
            Parcourir les produits →
          </Link>
        </div>
      </section>

      <nav aria-label="Pages utiles" className="mt-6">
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {SHORTCUTS.map((s) => (
            <li key={s.href} className="grid">
              <Link href={s.href} className="group rounded-2xl border border-line bg-white p-4 text-foreground transition hover:-translate-y-1 hover:shadow-soft">
                <span aria-hidden="true" className="text-3xl">{s.icon}</span>
                <span className="mt-2 block font-extrabold group-hover:text-brand-red">{s.title}</span>
                <span className="mt-1 block text-xs leading-5 text-muted">{s.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
