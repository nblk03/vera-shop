export default function AccountPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="mb-8 font-display text-3xl">Mon compte</h1>
      <div className="grid gap-4 sm:grid-cols-3">
        {["Mes commandes", "Mes informations", "Mes adresses"].map((label) => (
          <div key={label} className="rounded-xl border border-black/[0.08] p-6 text-sm hover:bg-sand/30">
            {label}
          </div>
        ))}
      </div>
    </main>
  );
}
