export default function ShippingPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="mb-6 font-display text-4xl">Livraison</h1>
      <div className="space-y-4 text-sm leading-relaxed text-muted">
        <p>Standard (48h) : offerte dès 100 € d&apos;achat, 5,90 € en dessous.</p>
        <p>Express (24h) : 9,90 €, disponible pour la France métropolitaine.</p>
        <p>Livraison en Europe : 3 à 5 jours ouvrés, frais calculés au checkout.</p>
      </div>
    </main>
  );
}
