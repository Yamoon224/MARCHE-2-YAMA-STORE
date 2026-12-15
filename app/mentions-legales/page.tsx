import { LEGAL, SHOP } from "@/lib/shop";

export const metadata = {
  title: "Mentions légales - Marché de Yama",
  description: "Mentions légales du site Marché de Yama : éditeur, directeur de la publication et hébergeur.",
};

const CONTACT_EMAIL = "sako_idrissa@yahoo.fr";
const UPDATED = "15 décembre 2026";
const TODO = "[à compléter]";

const val = (v: string) => (v.trim() ? v : TODO);

export default function LegalNoticePage() {
  const registeredAddress = LEGAL.registeredAddress.trim() || SHOP.address;
  const shopDiffers = registeredAddress !== SHOP.address;

  return (
    <main className="mx-auto w-[min(820px,calc(100%-28px))] py-8 text-[15px] leading-7 text-[#26332a] sm:py-12">
      <h1 className="font-display text-3xl font-extrabold">Mentions légales</h1>
      <p className="mt-1 text-sm text-[#5d6b60]">Dernière mise à jour : {UPDATED}</p>

      <Section title="Éditeur du site">
        <p>
          {val(LEGAL.companyName)} (nom commercial : {SHOP.name})<br />
          Forme juridique : {val(LEGAL.legalForm)}
          {LEGAL.shareCapital && <> au capital de {LEGAL.shareCapital}</>}
          <br />
          Siège social : {registeredAddress}<br />
          SIRET : {val(LEGAL.siret)}<br />
          Immatriculation : {val(LEGAL.registry)}<br />
          {LEGAL.vatNumber && <>N° de TVA intracommunautaire : {LEGAL.vatNumber}<br /></>}
          Téléphone : <a href={`tel:${SHOP.phone.replace(/[^+\d]/g, "")}`} className="font-bold underline">{SHOP.phone}</a><br />
          E-mail : <a href={`mailto:${CONTACT_EMAIL}`} className="font-bold underline">{CONTACT_EMAIL}</a>
        </p>
        {shopDiffers && <p className="mt-2">Adresse de la boutique : {SHOP.address}.</p>}
      </Section>

      <Section title="Directeur de la publication">
        <p>{val(LEGAL.publicationDirector)}</p>
      </Section>

      <Section title="Hébergeur">
        <p>
          {LEGAL.host.name}<br />
          {LEGAL.host.address}<br />
          {LEGAL.host.registration && <>N° d&apos;immatriculation : {LEGAL.host.registration}<br /></>}
          <a href={LEGAL.host.website} target="_blank" rel="noopener noreferrer" className="underline">{LEGAL.host.website}</a>
        </p>
      </Section>

      <Section title="Propriété intellectuelle">
        <p>
          Les textes, images, logos et autres contenus du site sont la propriété de {SHOP.name} ou de leurs titulaires respectifs.
          Toute reproduction sans autorisation est interdite.
        </p>
      </Section>

      <Section title="Données personnelles et conditions de vente">
        <p>
          Consultez notre <a href="/confidentialite" className="underline">politique de confidentialité</a> et nos{" "}
          <a href="/conditions-utilisation" className="underline">conditions d&apos;utilisation et de vente</a>.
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
