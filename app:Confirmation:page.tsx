import Link from "next/link";
import { Check } from "lucide-react";

export default function ConfirmationPage() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="max-w-md text-center">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-sage/40">
          <Check size={24} />
        </div>
        <h1 className="mb-3 font-display text-3xl">Merci pour votre commande</h1>
        <p className="mb-8 text-sm text-muted">
          Un email de confirmation a été envoyé. Votre commande sera expédiée sous 24h.
        </p>
        <Link href="/" className="inline-block rounded-full bg-ink px-8 py-4 text-[13px] uppercase tracking-[0.1em] text-bg">
          Continuer mes achats
        </Link>
      </div>
    </main>
  );
}
