"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Lock, CreditCard, Truck } from "lucide-react";
import BagIcon from "@/components/BagIcon";
import { useCartStore, cartSubtotal } from "@/lib/cart-store";

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-[12px] uppercase tracking-[0.06em] text-muted">{label}</span>
      <input {...props} className="w-full rounded-lg border border-black/15 bg-white px-4 py-3 text-sm focus:border-black/50 focus:outline-none" />
    </label>
  );
}

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clear } = useCartStore();
  const [step, setStep] = useState<0 | 1>(0);
  const [shipMethod, setShipMethod] = useState<"standard" | "express">("standard");
  const [placing, setPlacing] = useState(false);

  const subtotal = cartSubtotal(items);
  const shipping = shipMethod === "express" ? 9.9 : subtotal >= 100 ? 0 : 5.9;
  const total = subtotal + shipping;

  const placeOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setPlacing(true);
    setTimeout(() => {
      clear();
      router.push("/paiement/confirmation");
    }, 1200);
  };

  return (
    <main>
      <div className="border-b border-black/[0.06] px-6 py-5">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <span className="font-display text-xl tracking-[0.15em]">VERA</span>
          <span className="flex items-center gap-1.5 text-[12px] text-muted"><Lock size={12} /> Paiement sécurisé</span>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-6 pt-6">
        <div className="flex gap-6 text-[13px] uppercase tracking-[0.06em] text-muted">
          {["Livraison", "Paiement"].map((s, i) => (
            <span key={s} className="flex items-center gap-2" style={{ color: i <= step ? "#1A1A1A" : "#6B6660" }}>
              <span
                className="flex h-5 w-5 items-center justify-center rounded-full text-[10px]"
                style={{ background: i <= step ? "#1A1A1A" : "transparent", color: i <= step ? "#F7F5F1" : "#6B6660", border: i <= step ? "none" : "1px solid #6B6660" }}
              >
                {i + 1}
              </span>
              {s}
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-10 md:grid-cols-[1.3fr_1fr]">
        <div>
          {step === 0 && (
            <form onSubmit={(e) => { e.preventDefault(); setStep(1); }} className="space-y-8">
              <div>
                <h2 className="mb-4 font-display text-lg">Coordonnées</h2>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Prénom" required />
                  <Field label="Nom" required />
                </div>
                <div className="mt-4"><Field label="Email" type="email" required /></div>
              </div>
              <div>
                <h2 className="mb-4 font-display text-lg">Adresse de livraison</h2>
                <div className="space-y-4">
                  <Field label="Adresse" required />
                  <div className="grid gap-4 sm:grid-cols-2">
                    <Field label="Code postal" required />
                    <Field label="Ville" required />
                  </div>
                </div>
              </div>
              <div>
                <h2 className="mb-4 font-display text-lg">Mode de livraison</h2>
                <div className="space-y-3">
                  {[
                    { id: "standard" as const, label: "Standard — 48h", price: subtotal >= 100 ? "Offerte" : "5,90 €" },
                    { id: "express" as const, label: "Express — 24h", price: "9,90 €" },
                  ].map((opt) => (
                    <label key={opt.id} className="flex cursor-pointer items-center justify-between rounded-lg border px-4 py-3" style={{ borderColor: shipMethod === opt.id ? "#1A1A1A" : "rgba(0,0,0,0.15)" }}>
                      <span className="flex items-center gap-3 text-sm">
                        <input type="radio" name="ship" checked={shipMethod === opt.id} onChange={() => setShipMethod(opt.id)} />
                        {opt.label}
                      </span>
                      <span className="text-sm text-muted">{opt.price}</span>
                    </label>
                  ))}
                </div>
              </div>
              <button type="submit" className="w-full rounded-full bg-ink py-4 text-[13px] uppercase tracking-[0.1em] text-bg hover:bg-[#333]">
                Continuer vers le paiement
              </button>
            </form>
          )}

          {step === 1 && (
            <form onSubmit={placeOrder} className="space-y-8">
              <button type="button" onClick={() => setStep(0)} className="mb-2 text-[12px] text-muted underline">← Modifier la livraison</button>
              <h2 className="mb-4 flex items-center gap-2 font-display text-lg"><CreditCard size={18} /> Paiement</h2>
              <div className="space-y-4">
                <Field label="Numéro de carte" placeholder="•••• •••• •••• ••••" required />
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Date d'expiration" placeholder="MM / AA" required />
                  <Field label="CVC" placeholder="•••" required />
                </div>
                <Field label="Nom sur la carte" required />
              </div>
              <button type="submit" disabled={placing} className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 text-[13px] uppercase tracking-[0.1em] text-bg hover:bg-[#333] disabled:opacity-60">
                {placing ? "Traitement..." : `Payer ${total.toFixed(2)} €`}
              </button>
              <p className="flex items-center justify-center gap-1.5 text-[11px] text-muted"><ShieldCheck size={13} /> Paiement chiffré et sécurisé par Stripe</p>
            </form>
          )}
        </div>

        <div className="rounded-xl bg-sand/40 p-6">
          {items.map((item) => (
            <div key={item.productId} className="flex gap-3 border-b border-black/[0.08] py-3 first:pt-0 last:border-0">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg" style={{ background: `${item.accent}22` }}>
                <BagIcon accent={item.accent} size={32} />
              </div>
              <div className="flex flex-1 items-center justify-between">
                <div>
                  <p className="text-sm">{item.name}</p>
                  <p className="text-[12px] text-muted">{item.color} · Qté {item.qty}</p>
                </div>
                <p className="text-sm">{(item.price * item.qty).toFixed(2)} €</p>
              </div>
            </div>
          ))}
          <div className="mt-4 space-y-2 border-t border-black/[0.08] pt-4 text-sm">
            <div className="flex justify-between text-muted"><span>Sous-total</span><span>{subtotal.toFixed(2)} €</span></div>
            <div className="flex justify-between text-muted"><span>Livraison</span><span>{shipping === 0 ? "Offerte" : `${shipping.toFixed(2)} €`}</span></div>
            <div className="flex justify-between border-t border-black/[0.08] pt-3 text-base"><span>Total</span><span>{total.toFixed(2)} €</span></div>
          </div>
          <div className="mt-5 flex items-center justify-center gap-4 text-[11px] text-muted">
            <span className="flex items-center gap-1"><ShieldCheck size={13} /> Sécurisé</span>
            <span className="flex items-center gap-1"><Truck size={13} /> Suivi inclus</span>
          </div>
        </div>
      </div>
    </main>
  );
}
