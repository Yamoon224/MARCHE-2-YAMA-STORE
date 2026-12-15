import { LEGAL, SHOP } from "@/lib/shop";

export const metadata = {
  title: "Conditions d'utilisation - Marché de Yama",
  description: "Conditions d'utilisation et de vente du site et de l'application Marché de Yama.",
};

const CONTACT_EMAIL = "sako_idrissa@yahoo.fr";
const UPDATED = "10 décembre 2026";

export default function TermsPage() {
  return (
    <main className="mx-auto w-[min(820px,calc(100%-28px))] py-8 text-[15px] leading-7 text-[#26332a] sm:py-12">
      <h1 className="font-display text-3xl font-extrabold">Conditions d&apos;utilisation</h1>
      <p className="mt-1 text-sm text-[#5d6b60]">Dernière mise à jour : {UPDATED}</p>
      <p className="mt-4">
        Ces conditions encadrent l&apos;utilisation du site et de l&apos;application mobile Marché de Yama, ainsi que la vente de produits
        qui y est proposée. En les utilisant ou en passant commande, vous acceptez ces conditions.
      </p>

      <Section title="1. Éditeur">
        <p>
          {LEGAL.companyName.trim() || SHOP.name}, {LEGAL.registeredAddress.trim() || SHOP.address}.<br />
          {LEGAL.siret && <>SIRET : {LEGAL.siret}<br /></>}
          Téléphone : <a href={`tel:${SHOP.phone.replace(/[^+\d]/g, "")}`} className="font-bold underline">{SHOP.phone}</a><br />
          E-mail : <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold underline">{CONTACT_EMAIL}</a>
        </p>
        <p className="mt-2">
          Voir aussi nos <a href="/mentions-legales" className="underline">mentions légales</a>.
        </p>
      </Section>

      <Section title="2. Le service">
        <p>
          Marché de Yama est un supermarché en ligne : vous consultez le catalogue, composez un panier et passez commande, avec livraison à
          Paris et en Île-de-France ou retrait en magasin. Le catalogue peut être consulté sans compte.
        </p>
      </Section>

      <Section title="3. Compte">
        <p>
          Vous pouvez commander avec ou sans compte. Si vous créez un compte, les informations fournies doivent être exactes et vous
          êtes responsable de la confidentialité de votre mot de passe. Vous pouvez demander la suppression de votre compte à tout moment
          via la page <a href="/suppression-compte" className="underline">Supprimer mon compte</a>.
        </p>
      </Section>

      <Section title="4. Produits et prix">
        <p>
          Les produits sont présentés avec le plus grand soin. Les prix sont indiqués en euros, toutes taxes comprises. Les photos sont
          non contractuelles. La disponibilité dépend du stock : si un produit commandé est indisponible, nous vous prévenons et vous
          proposons une solution (remplacement, retrait de l&apos;article ou annulation).
        </p>
      </Section>

      <Section title="5. Commande et paiement">
        <p>
          La commande est enregistrée après validation de votre panier. Vous pouvez payer par carte bancaire Visa ou Mastercard, via la
          page de paiement sécurisée de notre prestataire Stripe, ou en espèces à la livraison ou au retrait. Nous ne conservons pas vos
          données de carte. Une commande payée par carte est confirmée après acceptation du paiement.
        </p>
      </Section>

      <Section title="6. Livraison et retrait">
        <p>
          La livraison est proposée à Paris et en Île-de-France. Les délais et créneaux sont indiqués lors de la commande et sont donnés à
          titre indicatif. Le retrait se fait en magasin ({SHOP.address}) aux horaires d&apos;ouverture. Vous pouvez suivre votre commande
          dans l&apos;application ou avec votre numéro de suivi. Merci de vérifier votre commande à la réception et de nous signaler toute
          anomalie rapidement.
        </p>
      </Section>

      <Section title="7. Annulation et réclamations">
        <p>
          Vous pouvez annuler une commande tant qu&apos;elle n&apos;est pas expédiée, depuis le détail de la commande ou en nous contactant. Un
          paiement déjà effectué est alors remboursé par le même moyen. Pour tout produit non conforme ou abîmé, contactez-nous avec votre
          numéro de commande : nous procédons à un remplacement ou à un remboursement.
        </p>
      </Section>

      <Section title="8. Droit de rétractation">
        <p>
          Conformément aux articles L221-18 et suivants du Code de la consommation, vous disposez d&apos;un délai de 14 jours à compter de
          la réception de votre commande pour vous rétracter, sans avoir à motiver votre décision. Ce droit s&apos;applique aux produits non
          alimentaires (par exemple savons, bijoux, balais et articles d&apos;entretien).
        </p>
        <p className="mt-2">
          Il ne s&apos;applique pas, selon l&apos;article L221-28 du même code, aux denrées alimentaires susceptibles de se détériorer ou de
          se périmer rapidement, ni aux biens descellés qui ne peuvent être renvoyés pour des raisons d&apos;hygiène ou de protection de la
          santé (par exemple produits cosmétiques ou de soin ouverts).
        </p>
        <p className="mt-2">
          Pour vous rétracter, informez-nous de votre décision de façon dépourvue d&apos;ambiguïté (par e-mail à{" "}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold underline">{CONTACT_EMAIL}</a>, par téléphone ou en magasin) en
          indiquant votre numéro de commande. Vous pouvez utiliser le modèle de formulaire de rétractation de l&apos;annexe à l&apos;article
          R221-1 du Code de la consommation. Renvoyez ou rapportez les produits, non utilisés et dans leur emballage d&apos;origine, au plus
          tard 14 jours après votre communication. Les frais de retour sont à votre charge. Nous vous remboursons, y compris les frais de
          livraison standard, au plus tard 14 jours après réception de votre demande, par le même moyen de paiement (nous pouvons différer
          le remboursement jusqu&apos;à la réception des produits ou une preuve de leur expédition).
        </p>
        <p className="mt-2">
          Vos droits au titre de la garantie légale de conformité restent applicables. Le consommateur peut recourir gratuitement à un
          médiateur de la consommation en cas de litige non résolu.
        </p>
      </Section>

      <Section title="9. Utilisation acceptable">
        <p>
          Vous vous engagez à utiliser le service de façon loyale : ne pas tenter d&apos;accéder à des données qui ne vous concernent pas, ne
          pas perturber le fonctionnement du service et ne pas passer de commandes frauduleuses. Nous pouvons suspendre un compte en cas
          d&apos;abus.
        </p>
      </Section>

      <Section title="10. Données personnelles">
        <p>
          Le traitement de vos données est décrit dans notre <a href="/confidentialite" className="underline">politique de confidentialité</a>.
        </p>
      </Section>

      <Section title="11. Responsabilité">
        <p>
          Nous mettons tout en œuvre pour assurer la disponibilité du service, sans pouvoir garantir l&apos;absence d&apos;interruption ou
          d&apos;erreur. Notre responsabilité ne saurait être engagée en cas de force majeure ou de fait imputable à l&apos;utilisateur.
        </p>
      </Section>

      <Section title="12. Droit applicable et modifications">
        <p>
          Ces conditions sont soumises au droit français. Nous pouvons les modifier ; la version applicable est celle en ligne à la date de
          votre commande.
        </p>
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
