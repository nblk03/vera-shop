import Link from "next/link";
import { ShieldCheck, Truck, RotateCcw, Star, Instagram, ChevronRight } from "lucide-react";
import BagIcon from "@/components/BagIcon";
import ProductGrid from "@/components/ProductGrid";
import NewsletterForm from "@/components/NewsletterForm";

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden px-6 pt-10 md:pt-16">
        <div className="mx-auto grid max-w-7xl items-center gap-10 md:grid-cols-2">
          <div>
            <p className="mb-4 text-[13px] uppercase tracking-[0.2em] text-muted">Collection Été</p>
            <h1 className="font-display text-[15vw] leading-[0.95] tracking-tight md:text-[4.2vw]">
              La transparence
              <br />
              a du style.
            </h1>
            <p className="mt-6 max-w-md text-muted">
              Des sacs jelly résistants à l&apos;eau, pensés pour la plage comme pour la ville. Légers, colorés,
              indispensables cet été.
            </p>
            <Link
              href="/collection"
              className="mt-8 inline-block rounded bg-ink px-8 py-4 text-[13px] uppercase tracking-[0.1em] text-bg transition-colors hover:bg-[#333]"
            >
              Découvrir la collection
            </Link>
          </div>
          <div
            className="flex aspect-square items-center justify-center rounded-2xl"
            style={{ background: "linear-gradient(135deg,#B8DCE822,#F4C9CE22)" }}
          >
            <BagIcon accent="#1A1A1A" size={260} />
          </div>
        </div>
      </section>

      {/* Best sellers */}
      <section id="collection" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 flex items-end justify-between">
          <h2 className="font-display text-3xl md:text-4xl">Best-sellers</h2>
          <Link href="/collection" className="flex items-center gap-1 text-[13px] uppercase tracking-[0.1em] text-muted hover:text-ink">
            Tout voir <ChevronRight size={14} />
          </Link>
        </div>
        <ProductGrid />
      </section>

      {/* Why choose us */}
      <section className="bg-sand/50 px-6 py-24">
        <div className="mx-auto max-w-5xl">
          <h2 className="mb-14 text-center font-display text-3xl md:text-4xl">Pourquoi VERA</h2>
          <div className="grid gap-10 md:grid-cols-3">
            {[
              { icon: ShieldCheck, title: "Résistant à l'eau", text: "Pensé pour la plage, la pluie et le quotidien sans compromis." },
              { icon: Truck, title: "Livraison 48h", text: "Expédié depuis la France, suivi en temps réel." },
              { icon: RotateCcw, title: "Retours 30 jours", text: "Essayez sans risque, remboursement simple." },
            ].map((f) => (
              <div key={f.title} className="text-center">
                <f.icon size={26} className="mx-auto mb-4" strokeWidth={1.5} />
                <h3 className="mb-2 text-sm uppercase tracking-[0.08em]">{f.title}</h3>
                <p className="text-sm text-muted">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-5xl px-6 py-24">
        <h2 className="mb-12 text-center font-display text-3xl md:text-4xl">Elles portent VERA</h2>
        <div className="grid gap-8 md:grid-cols-3">
          {[
            { name: "Camille", text: "Le sac parfait pour l'été, il passe du sac de plage au sac de ville sans effort." },
            { name: "Lina", text: "Qualité surprenante pour le prix, et la couleur rose est magnifique en vrai." },
            { name: "Sarah", text: "Résistant à l'eau comme promis, j'ai testé à la piscine tout l'été." },
          ].map((t) => (
            <div key={t.name} className="rounded-lg bg-white/60 p-6">
              <div className="mb-3 flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => <Star key={j} size={13} fill="#1A1A1A" />)}
              </div>
              <p className="mb-4 text-sm text-muted">&quot;{t.text}&quot;</p>
              <p className="text-[13px] uppercase tracking-[0.08em]">{t.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram */}
      <section id="nouveautes" className="px-6 pb-24">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-center justify-center gap-2 text-[13px] uppercase tracking-[0.1em] text-muted">
            <Instagram size={16} /> @vera.bags
          </div>
          <div className="grid grid-cols-3 gap-3 md:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="flex aspect-square items-center justify-center rounded bg-sand/40">
                <BagIcon accent={["#F4C9CE", "#B8DCE8", "#B9C9B3", "#1A1A1A"][i % 4]} size={50} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section id="apropos" className="bg-ink px-6 py-20 text-bg">
        <div className="mx-auto max-w-xl text-center">
          <h2 className="mb-3 font-display text-2xl md:text-3xl">Rejoignez VERA</h2>
          <p className="mb-8 text-sm text-white/60">
            -10% sur votre première commande, et un accès prioritaire aux nouvelles couleurs.
          </p>
          <NewsletterForm />
        </div>
      </section>
    </main>
  );
}
