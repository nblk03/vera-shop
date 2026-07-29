"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Heart, ShoppingBag, Star, ShieldCheck, Truck, RotateCcw, Minus, Plus, ChevronDown } from "lucide-react";
import BagIcon from "./BagIcon";
import { Product, PRODUCTS } from "@/lib/products";
import { useCartStore } from "@/lib/cart-store";

const FAQ = [
  { q: "Le sac est-il vraiment résistant à l'eau ?", a: "Oui, le PVC utilisé est traité pour résister aux éclaboussures, à la pluie et au sable. Évitez toutefois l'immersion prolongée." },
  { q: "Quels sont les délais de livraison ?", a: "Expédition sous 24h, livraison en 48h en France métropolitaine." },
];

export default function ProductDetail({ product }: { product: Product }) {
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState<"description" | "details" | "entretien">("description");
  const [openFaq, setOpenFaq] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [showSticky, setShowSticky] = useState(false);
  const addItem = useCartStore((s) => s.addItem);

  useEffect(() => {
    const onScroll = () => setShowSticky(window.scrollY > 520);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleAdd = () => {
    addItem(product, qty);
    setToast(`${qty} × ${product.name} ajouté au panier`);
    setTimeout(() => setToast(null), 2400);
  };

  const similar = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <main className="min-h-screen pb-24 md:pb-0">
      <div
        className="fixed bottom-24 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-6 py-3 text-center text-sm text-bg shadow-lg transition-all duration-300 md:bottom-6"
        style={{ opacity: toast ? 1 : 0, transform: toast ? "translate(-50%,0)" : "translate(-50%,12px)", pointerEvents: "none" }}
      >
        {toast}
      </div>

      <div className="mx-auto max-w-7xl px-6 pt-6 text-[12px] uppercase tracking-[0.08em] text-muted">
        <Link href="/collection">Collection</Link> <span className="mx-1">/</span>{" "}
        <span className="text-ink">{product.name}</span>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-6 pt-6 md:grid-cols-2 md:gap-16">
        <div
          className="flex aspect-square items-center justify-center rounded-2xl"
          style={{ background: `linear-gradient(160deg,${product.accent}44,#F7F5F1)` }}
        >
          <BagIcon accent={product.accent} size={280} />
        </div>

        <div>
          <p className="mb-2 text-[13px] uppercase tracking-[0.15em] text-muted">Collection Été</p>
          <h1 className="font-display text-4xl">{product.name}</h1>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex gap-0.5">{Array.from({ length: 5 }).map((_, i) => <Star key={i} size={13} fill="#1A1A1A" />)}</div>
            <span className="text-[13px] text-muted">4.8 (212 avis)</span>
          </div>
          <p className="mt-5 text-2xl">{product.price} €</p>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-muted">{product.description}</p>

          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center rounded-full border border-black/15">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3" aria-label="Diminuer"><Minus size={14} /></button>
              <span className="w-6 text-center text-sm">{qty}</span>
              <button onClick={() => setQty((q) => q + 1)} className="p-3" aria-label="Augmenter"><Plus size={14} /></button>
            </div>
            <button onClick={handleAdd} className="flex-1 rounded-full bg-ink py-4 text-[13px] uppercase tracking-[0.1em] text-bg hover:bg-[#333]">
              Ajouter au panier
            </button>
            <button className="rounded-full border border-black/15 p-4 hover:bg-black/[0.03]" aria-label="Wishlist">
              <Heart size={16} />
            </button>
          </div>
          <p className="mt-3 text-[12px] text-muted">En stock — expédié sous 24h</p>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t border-black/[0.08] pt-6">
            {[
              { icon: ShieldCheck, text: "Paiement sécurisé" },
              { icon: Truck, text: "Livraison 48h" },
              { icon: RotateCcw, text: "Retour 30j" },
            ].map((b) => (
              <div key={b.text} className="flex flex-col items-center gap-2 text-center">
                <b.icon size={18} strokeWidth={1.5} />
                <span className="text-[11px] text-muted">{b.text}</span>
              </div>
            ))}
          </div>

          <div className="mt-10">
            <div className="flex gap-6 border-b border-black/[0.08] text-[13px] uppercase tracking-[0.06em]">
              {(["description", "details", "entretien"] as const).map((key) => (
                <button key={key} onClick={() => setTab(key)} className="relative pb-3" style={{ color: tab === key ? "#1A1A1A" : "#6B6660" }}>
                  {key === "description" ? "Description" : key === "details" ? "Caractéristiques" : "Entretien"}
                  {tab === key && <span className="absolute bottom-0 left-0 h-[2px] w-full bg-ink" />}
                </button>
              ))}
            </div>
            <div className="pt-5 text-sm leading-relaxed text-muted">
              {tab === "description" && <p>{product.description}</p>}
              {tab === "details" && (
                <ul className="space-y-1">{product.details.map((d) => <li key={d}>{d}</li>)}</ul>
              )}
              {tab === "entretien" && <p>{product.care}</p>}
            </div>
          </div>
        </div>
      </div>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <h2 className="mb-10 font-display text-2xl md:text-3xl">Vous aimerez aussi</h2>
        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {similar.map((p) => (
            <Link key={p.id} href={`/produit/${p.slug}`} className="group">
              <div
                className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-lg"
                style={{ background: `linear-gradient(135deg,${p.accent}33,#F7F5F1)` }}
              >
                <div className="transition-transform duration-500 group-hover:scale-105">
                  <BagIcon accent={p.accent} size={100} />
                </div>
              </div>
              <div className="mt-3">
                <p className="text-sm">{p.name}</p>
                <p className="text-[13px] text-muted">{p.color}</p>
                <p className="mt-1 text-sm">{p.price} €</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-2xl px-6 pb-24">
        <h2 className="mb-6 font-display text-2xl md:text-3xl">Questions fréquentes</h2>
        {FAQ.map((item, i) => (
          <div key={item.q} className="border-b border-black/[0.08]">
            <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="flex w-full items-center justify-between py-5 text-left">
              <span className="text-sm">{item.q}</span>
              <ChevronDown size={16} className="transition-transform duration-300" style={{ transform: openFaq === i ? "rotate(180deg)" : "rotate(0)" }} />
            </button>
            <div className="overflow-hidden transition-all duration-300" style={{ maxHeight: openFaq === i ? "200px" : "0px" }}>
              <p className="pb-5 text-sm text-muted">{item.a}</p>
            </div>
          </div>
        ))}
      </section>

      <div
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-black/[0.08] bg-bg/95 backdrop-blur-md transition-transform duration-300"
        style={{ transform: showSticky ? "translateY(0)" : "translateY(100%)" }}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-3">
          <div>
            <p className="text-sm leading-tight">{product.name}</p>
            <p className="text-[12px] text-muted">{product.color} — {product.price} €</p>
          </div>
          <button onClick={handleAdd} className="flex items-center gap-2 rounded-full bg-ink px-6 py-3 text-[12px] uppercase tracking-[0.08em] text-bg hover:bg-[#333]">
            <ShoppingBag size={14} /> Ajouter
          </button>
        </div>
      </div>
    </main>
  );
}
