import { ForgotPasswordForm } from "@/components/account/ForgotPasswordForm";

export const metadata = { title: "Mot de passe oublié - Marché de Yama" };

export default function ForgotPasswordPage() {
  return (
    <main className="px-4 py-8 sm:py-12">
      <ForgotPasswordForm />
    </main>
  );
}
