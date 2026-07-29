import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });

export const metadata: Metadata = {
  title: "VERA — La transparence a du style",
  description:
    "Sacs jelly premium, résistants à l'eau, pensés pour la plage comme pour la ville. Découvrez la collection été VERA.",
  openGraph: {
    title: "VERA — La transparence a du style",
    description: "Sacs jelly premium, résistants à l'eau. Collection été.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body className={`${fraunces.variable} ${inter.variable} bg-bg font-sans text-ink antialiased`}>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
