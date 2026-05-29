"use client";

import { motion } from "framer-motion";

export default function HeroSection() {
  const scrollToDrinks = () => {
    const vh = window.innerHeight;
    window.scrollTo({
      top: vh * 1.05,
      behavior: "smooth",
    });
  };

  return (
    <section
      id="hero"
      className="relative w-full h-screen flex items-center overflow-hidden"
      style={{ zIndex: 2 }}
    >
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/hero.jpeg')",
        }}
      />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/30 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        <div className="max-w-2xl">
          {/* Welcome */}
          <motion.p
            className="text-white/70 text-sm md:text-base tracking-[0.3em] uppercase font-[family-name:var(--font-dm-sans)] font-light mb-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Welcome To
          </motion.p>

          {/* Starbucks */}
          <motion.h1
            className="font-[family-name:var(--font-playfair)] text-6xl md:text-7xl lg:text-8xl font-bold mb-3 leading-[0.95]"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <span style={{ color: "#006241" }} className="text-shadow">
              Starbucks
            </span>
          </motion.h1>

          {/* Where Every Sip */}
          <motion.h2
            className="font-[family-name:var(--font-playfair)] text-2xl md:text-3xl lg:text-4xl text-white font-light mb-8 leading-snug text-shadow"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
          >
            Where Every Sip Feels
            <br />
            Extraordinary
          </motion.h2>

          {/* Subheadline */}
          <motion.p
            className="font-[family-name:var(--font-cormorant)] italic text-xl md:text-2xl text-white/70 mb-12 tracking-wide"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
          >
            Swirl Into Something Unforgettable
          </motion.p>

          {/* CTA Button */}
          <motion.button
            onClick={scrollToDrinks}
            className="group relative px-10 py-4 rounded-full text-white text-sm md:text-base font-[family-name:var(--font-dm-sans)] font-medium tracking-wider uppercase overflow-hidden transition-all duration-500 cursor-pointer"
            style={{ backgroundColor: "#006241" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(0, 98, 65, 0.4)" }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="relative z-10">Explore Drinks</span>
            <div className="absolute inset-0 bg-gradient-to-r from-[#00754a] to-[#006241] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </motion.button>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
      >
        <span className="text-white/40 text-xs font-[family-name:var(--font-dm-sans)] tracking-[0.2em] uppercase">
          Scroll
        </span>
        <motion.div
          className="w-[1px] h-8 bg-white/30"
          animate={{ scaleY: [1, 0.5, 1], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>
    </section>
  );
}
