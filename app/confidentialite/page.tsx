import { pageMetadata } from "@/lib/seo";
import { LEGAL, SHOP } from "@/lib/shop";

export const metadata = pageMetadata("Politique de confidentialité - Marché de Yama", "Comment Marché de Yama collecte, utilise et protège vos données personnelles.", "/confidentialite");

const CONTACT_EMAIL = "contact@marche2yama.com";
const UPDATED ="10 décembre 2026";

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-[min(820px,calc(100%-28px))] py-8 text-[15px] leading-7 text-[#26332a] sm:py-12">
      <h1 className="font-display text-3xl font-extrabold">Politique de confidentialité</h1>
      <p className="mt-1 text-sm text-[#5d6b60]">Dernière mise à jour : {UPDATED}</p>
      <p className="mt-4">
        Cette politique s&apos;applique au site et à l&apos;application mobile Marché de Yama. Elle explique quelles données nous collectons,
        pourquoi, et quels sont vos droits, conformément au Règlement général sur la protection des données (RGPD).
      </p>

      <Section title="1. Responsable du traitement">
        <p>
          {LEGAL.company} (magasin {SHOP.name}), {SHOP.address}.<br />
          Téléphone : <a href={`tel:${SHOP.phone.replace(/[^+\d]/g, "")}`} className="font-bold underline">{SHOP.phone}</a><br />
          E-mail : <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold underline">{CONTACT_EMAIL}</a>
        </p>
      </Section>

      <Section title="2. Données collectées">
        <ul className="list-disc pl-5">
          <li><b>Compte :</b> nom, adresse e-mail, numéro de téléphone et mot de passe (conservé sous forme chiffrée).</li>
          <li><b>Commandes :</b> produits commandés, montants, mode de livraison ou de retrait, adresse de livraison, historique et statut de suivi.</li>
          <li><b>Paiement :</b> le paiement par carte est traité par notre prestataire Stripe. Nous ne voyons ni ne conservons votre numéro de carte.</li>
          <li><b>Données techniques :</b> informations nécessaires au fonctionnement et à la sécurité du service (par exemple journaux de connexion et jeton de session).</li>
        </ul>
        <p className="mt-2">L&apos;application n&apos;accède ni à votre position précise, ni à vos contacts, ni à vos photos.</p>
      </Section>

      <Section title="3. Finalités et bases légales">
        <ul className="list-disc pl-5">
          <li>Créer et gérer votre compte, traiter et livrer vos commandes (exécution du contrat).</li>
          <li>Vous informer de l&apos;état de vos commandes et répondre à vos demandes (exécution du contrat, intérêt légitime).</li>
          <li>Prévenir la fraude et sécuriser le service (intérêt légitime).</li>
          <li>Respecter nos obligations comptables et légales (obligation légale).</li>
        </ul>
        <p className="mt-2">Nous ne vendons pas vos données et ne les utilisons pas à des fins publicitaires.</p>
      </Section>

      <Section title="4. Destinataires">
        <p>
          Vos données sont accessibles à l&apos;équipe de Marché de Yama et à nos prestataires, uniquement pour ce qui est nécessaire :
          hébergement du service, paiement en ligne (Stripe) et envoi des e-mails liés à votre compte et à vos commandes.
        </p>
      </Section>

      <Section title="5. Durée de conservation">
        <p>
          Les données de compte sont conservées tant que votre compte est actif. Les données de commande et de facturation sont conservées
          pendant la durée légale applicable (10 ans pour les pièces comptables). Après suppression de votre compte, les données qui ne
          sont pas soumises à une obligation légale sont effacées ou anonymisées.
        </p>
      </Section>

      <Section title="6. Vos droits">
        <p>
          Vous pouvez demander l&apos;accès à vos données, leur rectification, leur effacement, la limitation ou l&apos;opposition à leur traitement,
          ainsi que leur portabilité. Pour exercer ces droits, ou demander la suppression de votre compte, écrivez-nous à{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>, ou contactez-nous par téléphone ou par courrier. Pour supprimer votre compte,
          utilisez la page <a href="/suppression-compte" className="underline">Supprimer mon compte</a>. Vous pouvez également introduire une réclamation auprès de la CNIL
          (<a href="https://www.cnil.fr" className="underline" rel="noopener noreferrer">cnil.fr</a>).
        </p>
      </Section>

      <Section title="7. Sécurité">
        <p>
          Les échanges avec nos serveurs sont chiffrés (HTTPS). Les mots de passe sont chiffrés et la session de l&apos;application est
          stockée dans l&apos;espace sécurisé de votre téléphone.
        </p>
      </Section>

      <Section title="8. Mineurs">
        <p>Le service s&apos;adresse aux personnes majeures. Nous ne collectons pas sciemment de données de mineurs.</p>
      </Section>

      <Section title="9. Modifications">
        <p>Nous pouvons mettre à jour cette politique. La date de dernière mise à jour figure en haut de cette page.</p>
      </Section>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-7">
      <h2 className="mb-2 text-lg font-extrabold">{title}</h2>
      {children}
    </section>
  );
}
