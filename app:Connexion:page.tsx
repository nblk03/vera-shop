import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-sm flex-col justify-center px-6">
      <h1 className="mb-8 text-center font-display text-3xl">Connexion</h1>
      <form className="space-y-4">
        <input type="email" required placeholder="Email" className="w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm focus:border-black/50 focus:outline-none" />
        <input type="password" required placeholder="Mot de passe" className="w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm focus:border-black/50 focus:outline-none" />
        <button type="submit" className="w-full rounded-full bg-ink py-4 text-[13px] uppercase tracking-[0.1em] text-bg hover:bg-[#333]">
          Se connecter
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        Pas encore de compte ? <Link href="/inscription" className="underline">Créer un compte</Link>
      </p>
    </main>
  );
}
