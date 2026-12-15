import { pageMetadata } from "@/lib/seo";
import { LEGAL, SHOP } from "@/lib/shop";

export const metadata = pageMetadata("Conditions générales de vente - Marché de Yama", "Conditions générales de vente de Marché de Yama : commande, paiement, livraison, rétractation et garanties.", "/cgv");

const UPDATED = "15 décembre 2026";

export default function CgvPage() {
  const tel = SHOP.phone.replace(/[^+\d]/g, "");
  const contact = <a href={`mailto:${LEGAL.contactEmail}`} className="font-bold underline">{LEGAL.contactEmail}</a>;
  const returns = <a href={`mailto:${LEGAL.returnEmail}`} className="font-bold underline">{LEGAL.returnEmail}</a>;

  return (
    <main className="mx-auto w-[min(820px,calc(100%-28px))] py-8 text-[15px] leading-7 text-[#26332a] sm:py-12">
      <h1 className="font-display text-3xl font-extrabold">Conditions générales de vente</h1>
      <p className="mt-1 text-sm text-[#5d6b60]">Dernière mise à jour : {UPDATED}</p>

      <Section title="1. Champ d'application">
        <p>
          Les présentes conditions générales de vente s&apos;appliquent aux commandes passées par des consommateurs sur {LEGAL.site}, avec
          livraison à domicile dans une zone desservie ou retrait à la boutique {SHOP.name}. La version applicable est celle communiquée
          avant la validation de la commande.
        </p>
      </Section>

      <Section title="2. Produits et disponibilité">
        <p>
          Les caractéristiques essentielles et le prix des produits sont indiqués sur leurs fiches. Les produits sont proposés dans la
          limite des stocks disponibles.
        </p>
        <p className="mt-2">
          Si un article devient indisponible après la commande, {SHOP.name} en informe le client. Tout remplacement nécessite son accord.
          Si l&apos;article indisponible a déjà été payé et qu&apos;aucun remplacement n&apos;est accepté, son montant est remboursé.
        </p>
      </Section>

      <Section title="3. Prix et frais de livraison">
        <p>
          Les prix sont indiqués en euros, toutes taxes comprises. Les frais de livraison, le minimum de commande lorsqu&apos;il s&apos;applique
          et le montant total à payer sont communiqués avant la validation de la commande.
        </p>
      </Section>

      <Section title="4. Commande et paiement">
        <p>
          Le client peut commander avec ou sans compte. Avant de valider sa commande, il peut vérifier et corriger les articles, les
          quantités, ses coordonnées et le mode de réception choisi. La validation de la commande entraîne une obligation de paiement. Une
          confirmation est ensuite envoyée par e-mail.
        </p>
        <p className="mt-2">
          Le paiement peut être effectué par carte Visa ou Mastercard, ou en espèces à la livraison ou au retrait, selon les options
          affichées pour la commande.
        </p>
      </Section>

      <Section title="5. Livraison et retrait">
        <p>
          La date ou le délai de livraison applicable est communiqué avant la validation de la commande. Pour une livraison, le client
          renseigne une adresse complète dans une zone desservie.
        </p>
        <p className="mt-2">
          Pour un retrait en boutique, les modalités de mise à disposition sont communiquées dans la confirmation de commande. Le point de
          retrait est situé au {SHOP.address}.
        </p>
        <p className="mt-2">
          En cas de retard, de non-livraison ou de produit manquant, endommagé ou différent de celui commandé, le client peut écrire à{" "}
          {contact} ou appeler le <a href={`tel:${tel}`} className="font-bold underline">{SHOP.phone}</a>. Le consommateur conserve les
          droits prévus par le Code de la consommation.
        </p>
      </Section>

      <Section title="6. Droit de rétractation et retours">
        <p>
          Pour les produits éligibles achetés en ligne, le client dispose de 14 jours à compter de la réception du bien pour exercer son
          droit de rétractation, sans justification. Si les biens d&apos;une même commande sont livrés séparément, le délai commence à la
          réception du dernier bien.
        </p>
        <p className="mt-2">
          Ce droit concerne notamment les bijoux ordinaires et les balais. Il ne s&apos;applique pas aux produits susceptibles de se
          détériorer ou de se périmer rapidement. Il ne s&apos;applique pas non plus aux biens scellés que le client a descellés après
          livraison et qui ne peuvent être renvoyés pour des raisons d&apos;hygiène ou de protection de la santé.
        </p>
        <p className="mt-2">
          Le client peut notifier sa rétractation par e-mail à {returns} en utilisant le formulaire ci-dessous ou en adressant une
          déclaration claire de sa décision. Il peut également exercer ce droit au moyen de la fonctionnalité de rétractation en ligne
          prévue à cet effet.
        </p>
        <p className="mt-2">
          Les articles doivent être renvoyés au plus tard 14 jours après la communication de la décision de rétractation. Pour obtenir les
          instructions de renvoi, le client peut écrire à {returns}.
        </p>
        <p className="mt-2">
          {SHOP.name} rembourse les sommes dues dans les 14 jours suivant la notification de la rétractation. En cas de rétractation portant
          sur l&apos;intégralité de la commande, le remboursement comprend les frais de livraison standard. Le remboursement peut être
          différé jusqu&apos;à la récupération des biens ou jusqu&apos;à la réception d&apos;une preuve de leur expédition, selon le premier de
          ces événements. Il est effectué avec le moyen de paiement initial, sauf accord exprès du client pour un autre moyen sans frais
          supplémentaires.
        </p>
      </Section>

      <Section title="7. Garanties légales">
        <p>
          Le consommateur bénéficie de la garantie légale de conformité prévue par les articles L. 217-3 et suivants du Code de la
          consommation et de la garantie des vices cachés prévue par les articles 1641 et suivants du Code civil.
        </p>
        <p className="mt-2">
          Pour exercer ces droits, le client peut écrire à {contact} en indiquant sa référence de commande et le problème rencontré.
        </p>
      </Section>

      <Section title="8. Réclamations et droit applicable">
        <p>
          Toute réclamation peut être adressée à {contact}. Les présentes conditions sont soumises au droit français, sous réserve des
          dispositions impératives de protection du consommateur.
        </p>
      </Section>

      <Section title="Formulaire de rétractation">
        <p>À envoyer à {returns}</p>
        <p className="mt-2">Je vous notifie ma rétractation concernant la vente du ou des biens suivants :</p>
        <ul className="mt-2 list-disc pl-6">
          <li>Bien(s) concerné(s) :</li>
          <li>Commandé(s) le / reçu(s) le :</li>
          <li>Numéro de commande, si disponible :</li>
          <li>Nom du consommateur :</li>
          <li>Adresse du consommateur :</li>
          <li>Date :</li>
          <li>Signature du consommateur, uniquement pour un envoi sur papier :</li>
        </ul>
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
