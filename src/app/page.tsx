import FrameCanvas from "@/components/FrameCanvas";
import FloatingLogo from "@/components/FloatingLogo";
import HeroSection from "@/components/HeroSection";
import DrinkSection from "@/components/DrinkSection";
import AboutSection from "@/components/AboutSection";
import Footer from "@/components/Footer";

const DRINKS = [
  {
    id: "mocha",
    drinkName: "Mocha Frappuccino",
    headline1: "The Ultimate Mocha Swirl",
    description1:
      "Rich chocolate waves and icy mocha indulgence crafted for pure refreshment.",
    headline2: "Beyond Ordinary Coffee",
    description2:
      "Smooth creamy mocha blended with bold coffee in mesmerizing swirling perfection.",
    accentColor: "#3C1518",
    accentColorLight: "#69310f",
    prices: { tall: "₹320", grande: "₹370", venti: "₹420" },
    titleFontVar: "--font-bodoni",
  },
  {
    id: "strawberry",
    drinkName: "Strawberry Acai Lemonade",
    headline1: "Taste The Strawberry Swirl",
    description1:
      "Fresh strawberry waves with icy refreshment in every smooth flowing sip.",
    headline2: "Pure Berry Bliss",
    description2:
      "Juicy strawberries and sparkling ice wrapped in refreshing liquid motion.",
    accentColor: "#C54B6C",
    accentColorLight: "#E8828A",
    prices: { tall: "₹295", grande: "₹345", venti: "₹395" },
    titleFontVar: "--font-prata",
  },
  {
    id: "latte",
    drinkName: "Iced Caffè Latte",
    headline1: "Iced Caffè Latte In Motion",
    description1:
      "Creamy espresso swirls with crisp ice and smooth refreshing latte flavor.",
    headline2: "Chilled. Smooth. Indulgent.",
    description2:
      "Rich iced caffè latte flowing with creamy depth and silky refreshment.",
    accentColor: "#6F4E37",
    accentColorLight: "#C4A484",
    prices: { tall: "₹250", grande: "₹300", venti: "₹350" },
    titleFontVar: "--font-libre-bodoni",
  },
];

export default function Home() {
  return (
    <>
      {/* Fixed Canvas Background — renders drink frames */}
      <FrameCanvas />

      {/* Floating Logo — top right, no navbar */}
      <FloatingLogo />

      {/* Main content — flows over the canvas */}
      <main className="relative" style={{ zIndex: 1 }}>
        {/* Hero Section — covers canvas with its own background */}
        <HeroSection />

        {/* Drink Storytelling Sections — transparent, canvas shows through */}
        {DRINKS.map((drink, index) => (
          <DrinkSection
            key={drink.id}
            {...drink}
            sectionIndex={index}
          />
        ))}

        {/* About Section — opaque white background */}
        <AboutSection />

        {/* Footer — opaque dark background */}
        <Footer />
      </main>
    </>
  );
}
