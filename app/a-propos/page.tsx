import { pageMetadata } from "@/lib/seo";
import Link from "next/link";
import { SHOP } from "@/lib/shop";

export const metadata = pageMetadata("À propos - Marché de Yama", "Marché de Yama, votre épicerie africaine à Paris et en Île-de-France : courses en ligne, livraison à domicile ou retrait gratuit en boutique.", "/a-propos");

export default function AboutPage() {
  return (
    <main className="mx-auto w-[min(820px,calc(100%-28px))] py-8 text-[15px] leading-7 text-[#26332a] sm:py-12">
      <h1 className="font-display text-3xl font-extrabold">Marché de Yama, votre épicerie africaine à Paris et en Île-de-France</h1>
      <p className="mt-4">
        Retrouvez les ingrédients que vous aimez, de l&apos;attiéké au plantain, en passant par les épices, les boissons et les produits
        frais. {SHOP.name} vous permet de faire vos courses en ligne et de retirer gratuitement votre commande en boutique. La livraison
        à domicile n&apos;est pas encore disponible.
      </p>
      <p className="mt-3">Vous pouvez aussi nous retrouver au {SHOP.address}.</p>
      <Link
        href="/aisles"
        className="mt-6 inline-flex min-h-11 items-center rounded-full bg-[#17251b] px-6 font-bold text-white hover:bg-[#26332a]"
      >
        Découvrir nos produits
      </Link>
    </main>
  );
}
