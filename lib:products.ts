export type Product = {
  id: number;
  slug: string;
  name: string;
  color: string;
  price: number;
  accent: string;
  description: string;
  details: string[];
  care: string;
};

export const PRODUCTS: Product[] = [
  {
    id: 1,
    slug: "le-sac-rivage",
    name: "Le Sac Rivage",
    color: "Rose Coquillage",
    price: 89,
    accent: "#F4C9CE",
    description:
      "Le sac jelly signature de VERA. Semi-transparent, résistant à l'eau, il accompagne vos journées de la plage à la ville.",
    details: ["Dimensions : 30 x 22 x 12 cm", "Anse : 55 cm", "PVC souple, ferrures dorées", "Poids : 320 g"],
    care: "Nettoyer avec un chiffon doux légèrement humide. Éviter l'exposition prolongée au soleil direct.",
  },
  {
    id: 2,
    slug: "le-sac-lagon",
    name: "Le Sac Lagon",
    color: "Bleu Ciel",
    price: 89,
    accent: "#B8DCE8",
    description: "Une teinte fraîche inspirée des eaux claires, pour un accessoire qui respire l'été.",
    details: ["Dimensions : 30 x 22 x 12 cm", "Anse : 55 cm", "PVC souple, ferrures dorées", "Poids : 320 g"],
    care: "Nettoyer avec un chiffon doux légèrement humide. Éviter l'exposition prolongée au soleil direct.",
  },
  {
    id: 3,
    slug: "le-sac-oasis",
    name: "Le Sac Oasis",
    color: "Vert Sauge",
    price: 89,
    accent: "#B9C9B3",
    description: "Un vert doux et naturel, pour celles qui préfèrent la discrétion à l'éclat.",
    details: ["Dimensions : 30 x 22 x 12 cm", "Anse : 55 cm", "PVC souple, ferrures dorées", "Poids : 320 g"],
    care: "Nettoyer avec un chiffon doux légèrement humide. Éviter l'exposition prolongée au soleil direct.",
  },
  {
    id: 4,
    slug: "le-sac-cristal",
    name: "Le Sac Cristal",
    color: "Transparent",
    price: 95,
    accent: "#1A1A1A",
    description: "La version la plus pure de la collection : totalement transparente, pour un look architectural.",
    details: ["Dimensions : 30 x 22 x 12 cm", "Anse : 55 cm", "PVC renforcé, ferrures dorées", "Poids : 340 g"],
    care: "Nettoyer avec un chiffon doux légèrement humide. Éviter l'exposition prolongée au soleil direct.",
  },
];

export const getProductBySlug = (slug: string) => PRODUCTS.find((p) => p.slug === slug);
