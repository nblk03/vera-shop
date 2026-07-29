"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Minus, Plus, X, ShieldCheck, Truck, Tag, ArrowRight } from "lucide-react";
import BagIcon from "@/components/BagIcon";
import { useCartStore, cartSubtotal } from "@/lib/cart-store";

export default function CartPage() {
  const { items, updateQty, removeItem } = useCartStore();
  const [promo, setPromo] = useState("");
  const [promoApplied, setPromoApplied] = useState<{ code: string; rate: number } | null>(null);
  const [promoError, setPromoError] = useState("");

  const subtotal = useMemo(() => cartSubtotal(items), [items]);
  const shipping = subtotal === 0 ? 0 : subtotal >= 100 ? 0 : 5.9;
  const discount = promoApplied ? Math.round(subtotal * promoApplied.rate * 100) / 100 : 0;
  const total = Math.max(0, subtotal - discount) + shipping;
  const freeShippingGap = Math.max(0, 100 - subtotal);

  const applyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promo.trim().toUpperCase() === "VERA10") {
      setPromoApplied({ code: "VERA10", rate: 0.1 });
      setPromoError("");
    } else {
      setPromoApplied(null);
      setPromoError("Code invalide");
    }
  };

  return (
    <main className="min-h-screen pb-32 md:pb-16">
      <div className="mx-auto max-w-5xl px-6 pt-10">
        <h1 className="mb-1 font-display text-3xl">Votre panier</h1>
        <p className="mb-8 text-sm text-muted">
          {items.reduce((s, i) => s + i.qty, 0)} article{items.reduce((s, i) => s + i.qty, 0) > 1 ? "s" : ""}
        </p>

        {items.length > 0 && (
          <div className="mb-8 rounded-xl bg-sand/50 p-4">
            <p className="mb-2 text-[13px]">
              {freeShippingGap > 0 ? (
                <>Plus que <strong>{freeShippingGap.toFixed(2)} €</strong> pour la livraison offerte 🚚</>
              ) : (
                <>Livraison offerte débloquée ✓</>
              )}
            </p>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white">
              <div className="h-full rounded-full bg-ink transition-all duration-500" style={{ width: `${Math.min(100, (subtotal / 100) * 100)}%` }} />
            </div>
          </div>
        )}

        {items.length === 0 ? (
          <div className="py-24 text-center">
            <p className="mb-4 text-muted">Votre panier est vide.</p>
            <Link href="/collection" className="inline-block rounded-full bg-ink px-8 py-3 text-[13px] uppercase tracking-[0.08em] text-bg">
              Découvrir la collection
            </Link>
          </div>
        ) : (
          <div className="grid gap-12 md:grid-cols-3">
            <div className="md:col-span-2">
              {items.map((item) => (
                <div key={item.productId} className="flex gap-4 border-b border-black/[0.08] py-6">
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg" style={{ background: `${item.accent}22` }}>
                    <BagIcon accent={item.accent} size={56} />
                  </div>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm">{item.name}</p>
                        <p className="text-[13px] text-muted">{item.color}</p>
                      </div>
                      <button onClick={() => removeItem(item.productId)} className="text-muted hover:text-ink" aria-label="Retirer">
                        <X size={16} />
                      </button>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center rounded-full border border-black/15">
                        <button onClick={() => updateQty(item.productId, item.qty - 1)} className="p-2" aria-label="Diminuer"><Minus size={12} /></button>
                        <span className="w-6 text-center text-sm">{item.qty}</span>
                        <button onClick={() => updateQty(item.productId, item.qty + 1)} className="p-2" aria-label="Augmenter"><Plus size={12} /></button>
                      </div>
                      <p className="text-sm">{(item.price * item.qty).toFixed(2)} €</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div>
              <div className="rounded-xl bg-sand/40 p-6">
                <h2 className="mb-4 text-sm uppercase tracking-[0.08em]">Résumé</h2>
                <form onSubmit={applyPromo} className="mb-5 flex gap-2">
                  <input
                    value={promo}
                    onChange={(e) => setPromo(e.target.value)}
                    placeholder="Code promo"
                    className="w-full rounded-full border border-black/15 bg-white px-4 py-2.5 text-sm placeholder:text-muted focus:border-black/40 focus:outline-none"
                  />
                  <button type="submit" className="shrink-0 rounded-full border border-black/15 px-4 py-2.5" aria-label="Appliquer">
                    <Tag size={14} />
                  </button>
                </form>
                {promoApplied && <p className="mb-3 text-[12px] text-[#4A6B4E]">Code {promoApplied.code} appliqué ✓</p>}
                {promoError && <p className="mb-3 text-[12px] text-red-500">{promoError}</p>}

                <div className="space-y-2 border-t border-black/[0.08] pt-4 text-sm">
                  <div className="flex justify-between text-muted"><span>Sous-total</span><span>{subtotal.toFixed(2)} €</span></div>
                  {discount > 0 && <div className="flex justify-between text-[#4A6B4E]"><span>Réduction</span><span>-{discount.toFixed(2)} €</span></div>}
                  <div className="flex justify-between text-muted"><span>Livraison</span><span>{shipping === 0 ? "Offerte" : `${shipping.toFixed(2)} €`}</span></div>
                  <div className="flex justify-between border-t border-black/[0.08] pt-3 text-base"><span>Total</span><span>{total.toFixed(2)} €</span></div>
                </div>

                <Link href="/paiement" className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-ink py-4 text-[13px] uppercase tracking-[0.1em] text-bg hover:bg-[#333]">
                  Passer au paiement <ArrowRight size={14} />
                </Link>

                <div className="mt-5 flex items-center justify-center gap-4 text-[11px] text-muted">
                  <span className="flex items-center gap-1"><ShieldCheck size={13} /> Paiement sécurisé</span>
                  <span className="flex items-center gap-1"><Truck size={13} /> Livraison 48h</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
