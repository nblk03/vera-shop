import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="mb-2 font-display text-6xl">404</p>
      <h1 className="mb-4 text-xl">Cette page n&apos;existe pas.</h1>
      <p className="mb-8 text-sm text-muted">Le lien est peut-être incorrect, ou la page a été déplacée.</p>
      <Link href="/" className="rounded-full bg-ink px-8 py-4 text-[13px] uppercase tracking-[0.1em] text-bg">
        Retour à l&apos;accueil
      </Link>
    </main>
  );
}
