import type { Metadata } from "next";
import { Instrument_Serif, Lato, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["italic", "normal"],
  variable: "--font-instrument",
  display: "swap",
});

const lato = Lato({
  subsets: ["latin"],
  weight: "300",
  variable: "--font-lato",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Les Pieds sur Terre – Paysagiste Annecy | Taille Haies & Jardins",
  description:
    "Les Pieds sur Terre : paysagiste à Annecy spécialisé dans la taille de haies, l'entretien de jardins et les terrains difficiles. 5/5 Google · Devis gratuit · 06 15 74 58 60.",
  keywords: [
    "paysagiste Annecy",
    "taille haies Annecy",
    "entretien jardin Annecy",
    "paysagiste Haute-Savoie",
    "terrain pente paysagiste",
  ],
  openGraph: {
    title: "Les Pieds sur Terre – Paysagiste Annecy",
    description: "Spécialiste terrains difficiles · 5/5 Google · Devis gratuit",
    type: "website",
    locale: "fr_FR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fr"
      className={`${jakarta.variable} ${instrument.variable} ${lato.variable}`}
    >
      <body className="antialiased font-display">{children}</body>
    </html>
  );
}
