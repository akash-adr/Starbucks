import type { Metadata } from "next";
import {
  Playfair_Display,
  Cormorant_Garamond,
  Inter,
  DM_Sans,
  Bodoni_Moda,
  Prata,
  Libre_Bodoni,
} from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

const bodoni = Bodoni_Moda({
  variable: "--font-bodoni",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
  style: ["normal", "italic"],
});

const prata = Prata({
  variable: "--font-prata",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

const libreBodoni = Libre_Bodoni({
  variable: "--font-libre-bodoni",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "Starbucks — Where Every Sip Feels Extraordinary",
  description:
    "Experience Starbucks like never before. Discover our handcrafted Mocha Frappuccino, Strawberry Acai Lemonade, and Iced Caffè Latte through an immersive cinematic journey.",
  keywords: [
    "Starbucks",
    "coffee",
    "Mocha Frappuccino",
    "Strawberry Acai Lemonade",
    "Iced Caffè Latte",
    "premium coffee experience",
  ],
  openGraph: {
    title: "Starbucks — Where Every Sip Feels Extraordinary",
    description:
      "An immersive cinematic journey through Starbucks' finest handcrafted beverages.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${cormorant.variable} ${inter.variable} ${dmSans.variable} ${bodoni.variable} ${prata.variable} ${libreBodoni.variable} antialiased`}
    >
      <body>{children}</body>
    </html>
  );
}
