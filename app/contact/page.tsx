import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { LEGAL, SHOP } from "@/lib/shop";

export const metadata = pageMetadata("Contact et questions fréquentes - Marché de Yama", "Contactez Marché de Yama et retrouvez les réponses sur la livraison, le retrait, le paiement et le suivi de commande.", "/contact");

const FAQ: { q: string; a: React.ReactNode }[] = [
  {
    q: "Livrez-vous à domicile ?",
    a: "Pas encore. La livraison à domicile n'est pas disponible pour le moment : seul le retrait gratuit à notre boutique de Charenton-le-Pont est proposé. Nous annoncerons l'ouverture de la livraison sur le site.",
  },
  {
    q: "Puis-je récupérer ma commande en boutique ?",
    a: "Oui. Le retrait est gratuit à notre boutique de Charenton-le-Pont.",
  },
  {
    q: "Dois-je créer un compte pour commander ?",
    a: "Non. Vous pouvez commander directement depuis votre panier sans créer de compte.",
  },
  {
    q: "Quels moyens de paiement acceptez-vous ?",
    a: "Vous pouvez payer par carte Visa ou Mastercard, ou en espèces selon les options proposées lors de la commande.",
  },
  {
    q: "Comment suivre ma commande ?",
    a: (
      <>
        Rendez-vous sur la page <Link href="/tracking" className="font-bold underline">Suivre ma commande</Link>. Si vous avez besoin
        d&apos;aide, contactez-nous en indiquant votre référence de commande.
      </>
    ),
  },
];

export default function ContactPage() {
  const tel = SHOP.phone.replace(/[^+\d]/g, "");
  return (
    <main className="mx-auto w-[min(820px,calc(100%-28px))] py-8 text-[15px] leading-7 text-[#26332a] sm:py-12">
      <h1 className="font-display text-3xl font-extrabold">Contact et questions fréquentes</h1>
      <p className="mt-3">Besoin d&apos;aide pour une commande, une livraison ou un retour ?</p>

      <div className="mt-6 grid gap-6 sm:grid-cols-3">
        <section>
          <h2 className="mb-1 text-lg font-extrabold">Service client</h2>
          <p>
            E-mail : <a href={`mailto:${LEGAL.contactEmail}`} className="font-bold underline">{LEGAL.contactEmail}</a><br />
            Téléphone : <a href={`tel:${tel}`} className="font-bold underline">{SHOP.phone}</a>
          </p>
        </section>
        <section>
          <h2 className="mb-1 text-lg font-extrabold">Retours et rétractation</h2>
          <p>
            E-mail : <a href={`mailto:${LEGAL.returnEmail}`} className="font-bold underline">{LEGAL.returnEmail}</a>
          </p>
        </section>
        <section>
          <h2 className="mb-1 text-lg font-extrabold">Notre boutique</h2>
          <address className="not-italic">{SHOP.address}</address>
          <a href={SHOP.routeUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-bold underline">
            Voir l&apos;itinéraire
          </a>
        </section>
      </div>

      <div className="mt-8">
        {FAQ.map(({ q, a }) => (
          <section key={q} className="mt-5">
            <h2 className="text-lg font-extrabold">{q}</h2>
            <p className="mt-1">{a}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
