import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { AccountMenu } from "./account/AccountMenu";
import { CartLink } from "./cart/CartLink";
import { MainNav } from "./MainNav";
import { MobileMenu } from "./MobileMenu";
import { SearchForm } from "./SearchForm";

export function Header() {
  return (
    <>
      <div className="bg-[#8f0013] text-sm text-white md:text-base">
        <div className="mx-auto flex h-[42px] max-w-[1200px] items-center justify-between gap-3 px-4">
          <strong className="min-w-0 truncate">Marché de Yama - les saveurs de l&apos;Afrique à portée de main.</strong>
          <span className="hidden shrink-0 gap-5 text-sm lg:flex">
            <span>🏬 Retrait gratuit en magasin · livraison bientôt</span>
            <span>✦ Produits sélectionnés</span>
          </span>
        </div>
      </div>
      <header className="sticky top-0 z-30 bg-gradient-to-br from-[#bd0019] to-[#e3132c] text-white shadow-[0_5px_22px_#7f001a30]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-[auto_1fr_auto] items-center gap-x-3 gap-y-2 px-3 py-2 sm:px-4 md:min-h-[120px] md:grid-cols-[auto_minmax(220px,440px)_auto] md:justify-between md:gap-5">
          <Suspense fallback={<span className="h-11 w-11 md:hidden" aria-hidden="true" />}>
            <MobileMenu />
          </Suspense>
          <Link href="/" aria-label="Marché de Yama, accueil" className="justify-self-center md:justify-self-start">
            <Image
              src="/brand/logo-marche-yama.png"
              alt="Marché de Yama"
              width={150}
              height={110}
              priority
              className="h-[72px] w-[98px] object-contain md:h-[110px] md:w-[150px]"
            />
          </Link>
          <Suspense fallback={<div className="order-last col-span-3 h-[52px] rounded-full bg-white md:h-11 md:order-none md:col-span-1" aria-hidden="true" />}>
            <SearchForm />
          </Suspense>
          <div className="flex items-center gap-2 justify-self-end">
            <Suspense fallback={<span className="hidden w-24 md:block" aria-hidden="true" />}>
              <AccountMenu />
            </Suspense>
            <CartLink />
          </div>
        </div>
        <Suspense fallback={<div className="h-[43px] border-t border-white/20 bg-[#b90018]" aria-hidden="true" />}>
          <MainNav />
        </Suspense>
      </header>
    </>
  );
}
