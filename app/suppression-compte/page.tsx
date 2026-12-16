import { pageMetadata } from "@/lib/seo";
import { SHOP } from "@/lib/shop";

export const metadata = pageMetadata("Supprimer mon compte - Marché de Yama", "Demandez la suppression de votre compte Marché de Yama et des données associées.", "/suppression-compte");

const CONTACT_EMAIL = "contact@marche2yama.com";
const SUBJECT = "Demande de suppression de compte - Marché de Yama";
const BODY = [
  "Bonjour,",
  "",
  "Je demande la suppression de mon compte Marché de Yama et des données associées.",
  "",
  "Nom : ",
  "E-mail ou téléphone du compte : ",
].join("\n");

export default function DeleteAccountPage() {
  const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(SUBJECT)}&body=${encodeURIComponent(BODY)}`;
  return (
    <main className="mx-auto w-[min(820px,calc(100%-28px))] py-8 text-[15px] leading-7 text-[#26332a] sm:py-12">
      <h1 className="font-display text-3xl font-extrabold">Supprimer mon compte et mes données</h1>
      <p className="mt-4">
        Cette page concerne le site et l&apos;application mobile Marché de Yama. Vous pouvez demander à tout moment la suppression de votre
        compte et des données associées.
      </p>

      <h2 className="mb-2 mt-7 text-lg font-extrabold">Comment faire la demande</h2>
      <ol className="list-decimal pl-5">
        <li>
          Envoyez un e-mail à <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold underline">{CONTACT_EMAIL}</a> avec pour objet
          « {SUBJECT} ».
        </li>
        <li>Indiquez votre nom et l&apos;adresse e-mail ou le numéro de téléphone utilisé pour votre compte.</li>
        <li>Nous vérifions votre identité, puis supprimons votre compte sous 30 jours et vous confirmons par e-mail.</li>
      </ol>
      <p className="mt-4">
        <a href={mailto} className="inline-flex min-h-11 items-center rounded-lg bg-[#bd0019] px-5 font-bold text-white hover:opacity-90">
          Rédiger ma demande par e-mail
        </a>
      </p>
      <p className="mt-3 text-sm text-[#5d6b60]">
        Vous pouvez aussi nous appeler au{" "}
        <a href={`tel:${SHOP.phone.replace(/[^+\d]/g, "")}`} className="underline">{SHOP.phone}</a>.
      </p>

      <h2 className="mb-2 mt-7 text-lg font-extrabold">Données supprimées</h2>
      <ul className="list-disc pl-5">
        <li>Votre compte : nom, e-mail, numéro de téléphone et mot de passe.</li>
        <li>Vos adresses de livraison enregistrées et vos préférences.</li>
        <li>Vos notifications et vos sessions de connexion.</li>
      </ul>

      <h2 className="mb-2 mt-7 text-lg font-extrabold">Données conservées</h2>
      <p>
        Les commandes et factures sont conservées pendant la durée légale (10 ans pour les pièces comptables). Elles sont détachées de votre
        identité lorsque la loi le permet, et ne sont utilisées que pour répondre à nos obligations comptables et légales.
      </p>

      <p className="mt-7 text-sm">
        Pour en savoir plus, consultez notre <a href="/confidentialite" className="underline">politique de confidentialité</a>.
      </p>
    </main>
  );
}
