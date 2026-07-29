import Link from "next/link";
import { Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="px-6 py-16 text-sm text-muted">
      <div className="mx-auto grid max-w-7xl gap-10 md:grid-cols-4">
        <div>
          <p className="mb-3 text-lg tracking-[0.1em] text-ink font-display">VERA</p>
          <p>La transparence a du style.</p>
        </div>
        <div>
          <p className="mb-3 uppercase tracking-[0.08em] text-ink">Aide</p>
          <ul className="space-y-2">
            <li><Link href="/faq">FAQ</Link></li>
            <li><Link href="/livraison">Livraison</Link></li>
            <li><Link href="/retours">Retours</Link></li>
            <li><Link href="/contact">Contact</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 uppercase tracking-[0.08em] text-ink">Légal</p>
          <ul className="space-y-2">
            <li><Link href="/cgv">CGV</Link></li>
            <li><Link href="/confidentialite">Confidentialité</Link></li>
          </ul>
        </div>
        <div>
          <p className="mb-3 uppercase tracking-[0.08em] text-ink">Suivez-nous</p>
          <div className="flex gap-3"><Instagram size={18} /></div>
        </div>
      </div>
      <p className="mx-auto mt-12 max-w-7xl border-t border-black/[0.06] pt-6 text-center text-xs">
        © 2026 VERA. Tous droits réservés.
      </p>
    </footer>
  );
}
