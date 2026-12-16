import { pageMetadata } from "@/lib/seo";
import { LEGAL, SHOP } from "@/lib/shop";

export const metadata = pageMetadata("Mentions légales - Marché de Yama", "Mentions légales du site marche2yama.com : société, enseigne, SIRET, boutique, contact et hébergeur.", "/mentions-legales");

const UPDATED = "15 décembre 2026";

export default function LegalNoticePage() {
  const tel = SHOP.phone.replace(/[^+\d]/g, "");
  return (
    <main className="mx-auto w-[min(820px,calc(100%-28px))] py-8 text-[15px] leading-7 text-[#26332a] sm:py-12">
      <h1 className="font-display text-3xl font-extrabold">Mentions légales</h1>
      <p className="mt-1 text-sm text-[#5d6b60]">Dernière mise à jour : {UPDATED}</p>

      <Section title="Le site">
        <p>
          Site : {LEGAL.site}<br />
          Société : {LEGAL.company}<br />
          Enseigne (nom du magasin) : {SHOP.name}<br />
          SIREN : {LEGAL.siren}<br />
          SIRET : {LEGAL.siret}
        </p>
      </Section>

      <Section title="Boutique et point de retrait">
        <p>
          {SHOP.address}, France<br />
          Téléphone : <a href={`tel:${tel}`} className="font-bold underline">{SHOP.phone}</a><br />
          Contact : <a href={`mailto:${LEGAL.contactEmail}`} className="font-bold underline">{LEGAL.contactEmail}</a><br />
          Retours et rétractation : <a href={`mailto:${LEGAL.returnEmail}`} className="font-bold underline">{LEGAL.returnEmail}</a>
        </p>
      </Section>

      <Section title="Hébergement">
        <p>
          {LEGAL.host.name}<br />
          {LEGAL.host.address}<br />
          E-mail : <a href={`mailto:${LEGAL.host.email}`} className="underline">{LEGAL.host.email}</a>
        </p>
      </Section>

      <Section title="Données personnelles">
        <p>
          La politique de confidentialité est accessible à l&apos;adresse suivante :{" "}
          <a href="/confidentialite" className="underline">https://{LEGAL.site}/confidentialite</a>
        </p>
      </Section>

      <Section title="Conditions de vente">
        <p>
          Les <a href="/cgv" className="underline">conditions générales de vente</a> et le formulaire de rétractation sont disponibles en ligne.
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
