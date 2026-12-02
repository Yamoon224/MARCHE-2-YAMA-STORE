import { Suspense } from "react";
import { ResetPasswordForm } from "@/components/account/ResetPasswordForm";

export const metadata = { title: "Nouveau mot de passe - Marché de Yama" };

type SearchParams = Promise<{ token?: string | string[]; email?: string | string[] }>;

export default function ResetPasswordPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <main className="px-4 py-8 sm:py-12">
      <Suspense fallback={<p className="text-center text-black/60">Chargement…</p>}>
        <Form searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Form({ searchParams }: { searchParams: SearchParams }) {
  const { token, email } = await searchParams;

  return <ResetPasswordForm token={typeof token === "string" ? token : ""} email={typeof email === "string" ? email : ""} />;
}
