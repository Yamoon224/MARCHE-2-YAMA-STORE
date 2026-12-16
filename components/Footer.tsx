import Link from "next/link";
import { SHOP } from "@/lib/shop";
import { CookiePreferencesButton } from "./CookieBanner";

export function Footer() {
  return (
    <footer className="mt-8 bg-[#17251b] pb-5 pt-9 text-[#dce8dd]">
      <div className="mx-auto grid w-[min(1200px,calc(100%-28px))] gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr_1fr]">
        <div>
          <b className="font-display text-2xl font-extrabold text-white">MARCHÉ DE YAMA</b>
          <p className="mt-1.5 text-[13px] leading-7 text-[#b7c7b9]">
            Les meilleurs produits, aux meilleurs prix. Retrouvez les saveurs de l&apos;Afrique dans votre quotidien, à Paris et en Île-de-France.
          </p>
        </div>
        <nav aria-label="La boutique">
          <h3 className="mb-2 text-[15px] font-extrabold text-white">La boutique</h3>
          <ul className="grid text-sm text-[#b7c7b9]">
            <li><Link href="/#categories" className="block py-2.5 hover:text-white">Nos catégories</Link></li>
            <li><Link href="/specialites" className="block py-2.5 hover:text-white">Spécialités</Link></li>
            <li><Link href="/recettes" className="block py-2.5 hover:text-white">Recettes</Link></li>
            <li><Link href="/aisles" className="block py-2.5 hover:text-white">Tous les produits</Link></li>
            <li><Link href="/cart" className="block py-2.5 hover:text-white">Mon panier</Link></li>
            <li><Link href="/tracking" className="block py-2.5 hover:text-white">Suivre ma commande</Link></li>
            <li><Link href="/a-propos" className="block py-2.5 hover:text-white">À propos</Link></li>
            <li><Link href="/contact" className="block py-2.5 hover:text-white">Contact et FAQ</Link></li>
          </ul>
        </nav>
        <nav aria-label="Mon compte">
          <h3 className="mb-2 text-[15px] font-extrabold text-white">Mon compte</h3>
          <ul className="grid text-sm text-[#b7c7b9]">
            <li><Link href="/login" className="block py-2.5 hover:text-white">Connexion</Link></li>
            <li><Link href="/orders" className="block py-2.5 hover:text-white">Mes commandes</Link></li>
          </ul>
        </nav>
        <section aria-labelledby="boutique-titre">
          <h3 id="boutique-titre" className="mb-2 text-[15px] font-extrabold text-white">Notre boutique</h3>
          <address className="text-sm not-italic leading-6 text-[#b7c7b9]">
            Marché de YAMA
            <br />
            22 rue de Paris
            <br />
            94220 Charenton-le-Pont
            {SHOP.phone && (
              <>
                <br />
                <a href={`tel:${SHOP.phone.replace(/[^+\d]/g, "")}`} className="font-bold text-white hover:underline">{SHOP.phone}</a>
              </>
            )}
          </address>
          {SHOP.hours.length > 0 && (
            <ul className="mt-1 text-sm leading-7 text-[#b7c7b9]">
              {SHOP.hours.map((h) => <li key={h}>{h}</li>)}
            </ul>
          )}
          <a href={SHOP.routeUrl} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center font-bold text-[#ffdc37] hover:underline">
            Itinéraire →
          </a>
        </section>
        <div>
          <h3 className="mb-2 text-[15px] font-extrabold text-white">Paiement</h3>
          <p className="text-sm leading-7 text-[#b7c7b9]">
            Carte bancaire Visa ou Mastercard, ou espèces au retrait en magasin
          </p>
          {/* eslint-disable-next-line @next/next/no-img-element -- petit logo statique */}
          <img
            src="/brand/paiements.png"
            alt="Paiement sécurisé par Stripe : Visa, Mastercard ou espèces"
            width={700}
            height={76}
            loading="lazy"
            className="mt-3 h-auto w-full max-w-[240px] rounded-lg bg-white px-3 py-2.5"
          />
        </div>
      </div>
      <p className="mx-auto mt-6 flex w-[min(1200px,calc(100%-28px))] flex-wrap justify-between gap-2 border-t border-white/20 pt-4 text-xs text-[#9eb0a1]">
        <span>© 2026 Marché de Yama, un magasin de IDS Global Services. Tous droits réservés.</span>
        <span className="flex flex-wrap gap-x-4">
          <Link href="/confidentialite" className="hover:text-white hover:underline">Politique de confidentialité</Link>
          <Link href="/conditions-utilisation" className="hover:text-white hover:underline">Conditions d&apos;utilisation</Link>
          <CookiePreferencesButton className="hover:text-white hover:underline" />
          <Link href="/cgv"className="hover:text-white hover:underline">CGV</Link>
          <Link href="/mentions-legales" className="hover:text-white hover:underline">Mentions légales</Link>
          <Link href="/suppression-compte" className="hover:text-white hover:underline">Supprimer mon compte</Link>
        </span>
        <span>Les saveurs de chez nous, près de chez vous.</span>
      </p>
    </footer>
  );
}
