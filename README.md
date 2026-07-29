# VERA — Boutique e-commerce (Next.js 14 / App Router)

Sacs jelly premium — "La transparence a du style."

## Démarrage

```bash
npm install
npm run dev
```

Le site tourne sur http://localhost:3000

## Stack

- Next.js 14 (App Router) + TypeScript
- TailwindCSS (tokens de marque dans `tailwind.config.ts`)
- Zustand (panier, persisté en localStorage) — `lib/cart-store.ts`
- Lucide Icons

## Structure

```
app/
  page.tsx                  → Accueil
  collection/                → Liste produits
  produit/[slug]/             → Fiche produit dynamique
  panier/                    → Panier
  paiement/                  → Checkout
  paiement/confirmation/      → Confirmation de commande
  compte/, connexion/         → Espace client (à brancher sur une vraie auth)
  faq/, a-propos/, livraison/, retours/, cgv/, confidentialite/
  not-found.tsx               → 404
components/
  Header.tsx, Footer.tsx, ProductGrid.tsx, ProductDetail.tsx, BagIcon.tsx, NewsletterForm.tsx
lib/
  products.ts                → Données produits (à remplacer par un vrai backend/CMS)
  cart-store.ts               → State panier global
```

## À brancher pour la production

- **Paiement** : intégrer Stripe (Checkout Sessions ou Elements) à la place du formulaire simulé dans `app/paiement/page.tsx`
- **Produits/stock** : remplacer `lib/products.ts` par un CMS (Sanity, Shopify headless) ou une base de données
- **Auth** : NextAuth.js ou équivalent pour `/connexion` et `/compte`
- **Images** : remplacer les illustrations SVG par de vraies photos produit (WebP, `next/image`)
- **Emails transactionnels** : Resend ou Postmark pour confirmation de commande, abandon de panier
- **Analytics/SEO** : sitemap.xml, robots.txt, Schema.org Product markup, Open Graph images

## Notes de conception

- Palette et typographie définies dans `tailwind.config.ts` (couleurs `bg`, `sand`, `ink`, `rose`, `sky`, `sage`)
- Toutes les illustrations de sacs sont des SVG générés (`components/BagIcon.tsx`) à remplacer par la photographie produit réelle
- Le panier est persisté en `localStorage` via Zustand — à remplacer par une session serveur si vous ajoutez une authentification
