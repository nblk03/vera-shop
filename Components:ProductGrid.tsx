"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import BagIcon from "./BagIcon";
import { PRODUCTS } from "@/lib/products";
import { useCartStore } from "@/lib/cart-store";

export default function ProductGrid() {
  const [wishlist, setWishlist] = useState<number[]>([]);
  const addItem = useCartStore((s) => s.addItem);

  const toggleWishlist = (id: number) =>
    setWishlist((w) => (w.includes(id) ? w.filter((x) => x !== id) : [...w, id]));

  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
      {PRODUCTS.map((p) => (
        <div key={p.id} className="group">
          <Link href={`/produit/${p.slug}`}>
            <div
              className="relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-lg"
              style={{ background: `linear-gradient(135deg,${p.accent}33,#F7F5F1)` }}
            >
              <div className="transition-transform duration-500 group-hover:scale-105">
                <BagIcon accent={p.accent} size={110} />
              </div>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  toggleWishlist(p.id);
                }}
                className="absolute right-3 top-3 rounded-full bg-white/70 p-2 backdrop-blur-sm hover:bg-white"
                aria-label="Ajouter à la wishlist"
              >
                <Heart size={14} fill={wishlist.includes(p.id) ? "#1A1A1A" : "none"} />
              </button>
            </div>
          </Link>
          <div className="mt-3">
            <Link href={`/produit/${p.slug}`}>
              <p className="text-sm">{p.name}</p>
              <p className="text-[13px] text-muted">{p.color}</p>
            </Link>
            <div className="mt-1 flex items-center justify-between">
              <p className="text-sm">{p.price} €</p>
              <button
                onClick={() => addItem(p)}
                className="text-[11px] uppercase tracking-[0.08em] text-muted underline decoration-transparent underline-offset-4 hover:text-ink hover:decoration-current"
              >
                Ajouter
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
