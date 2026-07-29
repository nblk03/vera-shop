"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, Heart, User, ShoppingBag, Menu, X } from "lucide-react";
import { useCartStore } from "@/lib/cart-store";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const items = useCartStore((s) => s.items);
  const cartCount = items.reduce((s, i) => s + i.qty, 0);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-all duration-300 ${
        scrolled ? "border-black/[0.06] bg-bg/80 backdrop-blur-md" : "border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <button className="md:hidden" onClick={() => setMenuOpen(true)} aria-label="Ouvrir le menu">
          <Menu size={22} />
        </button>
        <nav className="hidden gap-8 text-[13px] uppercase tracking-[0.12em] md:flex">
          <Link href="/collection" className="hover:opacity-60">Collection</Link>
          <Link href="/#nouveautes" className="hover:opacity-60">Nouveautés</Link>
          <Link href="/a-propos" className="hover:opacity-60">À propos</Link>
        </nav>
        <Link href="/" className="absolute left-1/2 -translate-x-1/2 font-display text-2xl tracking-[0.15em]">
          VERA
        </Link>
        <div className="flex items-center gap-5">
          <Search size={18} className="hidden cursor-pointer hover:opacity-60 md:block" />
          <Link href="/wishlist" className="hover:opacity-60" aria-label="Liste de souhaits">
            <Heart size={18} />
          </Link>
          <Link href="/compte" className="hidden hover:opacity-60 md:block" aria-label="Compte">
            <User size={18} />
          </Link>
          <Link href="/panier" className="relative hover:opacity-60" aria-label="Panier">
            <ShoppingBag size={18} />
            {cartCount > 0 && (
              <span className="absolute -right-2 -top-2 flex h-4 w-4 items-center justify-center rounded-full bg-ink text-[10px] text-bg">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>

      {menuOpen && (
        <div className="fixed inset-0 z-50 bg-bg">
          <div className="flex items-center justify-between px-6 py-5">
            <span className="text-2xl tracking-[0.15em] font-display">VERA</span>
            <button onClick={() => setMenuOpen(false)} aria-label="Fermer">
              <X size={22} />
            </button>
          </div>
          <nav className="mt-12 flex flex-col gap-8 px-8 text-2xl font-display">
            <Link href="/collection" onClick={() => setMenuOpen(false)}>Collection</Link>
            <Link href="/#nouveautes" onClick={() => setMenuOpen(false)}>Nouveautés</Link>
            <Link href="/a-propos" onClick={() => setMenuOpen(false)}>À propos</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
