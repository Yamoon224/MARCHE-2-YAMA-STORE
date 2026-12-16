import { pageMetadata } from "@/lib/seo";
import { LEGAL, SHOP } from "@/lib/shop";

export const metadata = pageMetadata("Conditions d'utilisation - Marché de Yama", "Conditions d'utilisation du site et de l'application Marché de Yama.", "/conditions-utilisation");

const UPDATED = "15 décembre 2026";

export default function TermsPage() {
  return (
    <main className="mx-auto w-[min(820px,calc(100%-28px))] py-8 text-[15px] leading-7 text-[#26332a] sm:py-12">
      <h1 className="font-display text-3xl font-extrabold">Conditions d&apos;utilisation</h1>
      <p className="mt-1 text-sm text-[#5d6b60]">Dernière mise à jour : {UPDATED}</p>
      <p className="mt-4">
        Ces conditions encadrent l&apos;utilisation du site et de l&apos;application mobile {SHOP.name}. La vente de produits est régie par nos{" "}
        <a href="/cgv" className="underline">conditions générales de vente</a>. L&apos;éditeur du site est identifié dans les{" "}
        <a href="/mentions-legales" className="underline">mentions légales</a>.
      </p>

      <Section title="1. Le service">
        <p>
          {SHOP.name} est un supermarché en ligne : vous consultez le catalogue, composez un panier et passez commande, avec retrait en
          magasin (la livraison à domicile n&apos;est pas encore disponible). Le catalogue peut être consulté sans compte.
        </p>
      </Section>

      <Section title="2. Compte">
        <p>
          Vous pouvez commander avec ou sans compte. Si vous créez un compte, les informations fournies doivent être exactes et vous
          êtes responsable de la confidentialité de votre mot de passe. Vous pouvez demander la suppression de votre compte à tout moment
          via la page <a href="/suppression-compte" className="underline">Supprimer mon compte</a>.
        </p>
      </Section>

      <Section title="3. Utilisation acceptable">
        <p>
          Vous vous engagez à utiliser le service de façon loyale : ne pas tenter d&apos;accéder à des données qui ne vous concernent pas, ne
          pas perturber le fonctionnement du service et ne pas passer de commandes frauduleuses. Nous pouvons suspendre un compte en cas
          d&apos;abus.
        </p>
      </Section>

      <Section title="4. Données personnelles">
        <p>
          Le traitement de vos données est décrit dans notre <a href="/confidentialite" className="underline">politique de confidentialité</a>.
        </p>
      </Section>

      <Section title="5. Responsabilité">
        <p>
          Nous mettons tout en œuvre pour assurer la disponibilité du service, sans pouvoir garantir l&apos;absence d&apos;interruption ou
          d&apos;erreur. Notre responsabilité ne saurait être engagée en cas de force majeure ou de fait imputable à l&apos;utilisateur.
        </p>
      </Section>

      <Section title="6. Contact, droit applicable et modifications">
        <p>
          Pour toute question : <a href={`mailto:${LEGAL.contactEmail}`} className="font-bold underline">{LEGAL.contactEmail}</a>. Ces
          conditions sont soumises au droit français, sous réserve des dispositions impératives de protection du consommateur. Nous
          pouvons les modifier ; la version applicable est celle en ligne à la date de votre utilisation.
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
