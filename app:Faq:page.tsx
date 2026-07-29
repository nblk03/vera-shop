"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const FAQ = [
  { q: "Les sacs sont-ils résistants à l'eau ?", a: "Oui, le PVC utilisé est traité pour résister aux éclaboussures, à la pluie et au sable." },
  { q: "Quels sont les délais de livraison ?", a: "Expédition sous 24h, livraison en 48h en France métropolitaine, 3-5 jours en Europe." },
  { q: "Comment retourner un article ?", a: "Vous disposez de 30 jours pour changer d'avis. Rendez-vous dans votre espace compte pour lancer un retour." },
  { q: "Les couleurs sont-elles fidèles aux photos ?", a: "Nous veillons à une colorimétrie fidèle, avec de légères variations possibles selon la lumière et l'écran." },
];

export default function FaqPage() {
  const [open, setOpen] = useState(0);
  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <h1 className="mb-8 font-display text-3xl">Questions fréquentes</h1>
      {FAQ.map((item, i) => (
        <div key={item.q} className="border-b border-black/[0.08]">
          <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between py-5 text-left">
            <span className="text-sm">{item.q}</span>
            <ChevronDown size={16} className="transition-transform duration-300" style={{ transform: open === i ? "rotate(180deg)" : "rotate(0)" }} />
          </button>
          <div className="overflow-hidden transition-all duration-300" style={{ maxHeight: open === i ? "200px" : "0px" }}>
            <p className="pb-5 text-sm text-muted">{item.a}</p>
          </div>
        </div>
      ))}
    </main>
  );
}
