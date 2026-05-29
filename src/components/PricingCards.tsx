"use client";

import { motion } from "framer-motion";

interface PricingCardsProps {
  prices: { tall: string; grande: string; venti: string };
  accentColor: string;
  opacity: number;
}

const sizes = [
  { key: "tall" as const, label: "Tall", ml: "354 ml" },
  { key: "grande" as const, label: "Grande", ml: "473 ml" },
  { key: "venti" as const, label: "Venti", ml: "591 ml" },
];

export default function PricingCards({
  prices,
  accentColor,
  opacity,
}: PricingCardsProps) {
  return (
    <motion.div
      className="flex flex-col sm:flex-row items-center justify-center gap-4 md:gap-6"
      style={{ opacity }}
    >
      {sizes.map((size, i) => (
        <motion.div
          key={size.key}
          className="glass rounded-2xl px-8 py-6 md:px-10 md:py-8 text-center min-w-[140px] md:min-w-[160px] group cursor-default"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: i * 0.15 }}
          whileHover={{
            scale: 1.05,
            boxShadow: `0 0 30px ${accentColor}30`,
          }}
        >
          {/* Size name */}
          <p className="font-[family-name:var(--font-dm-sans)] text-white/50 text-xs tracking-[0.25em] uppercase mb-3">
            {size.label}
          </p>

          {/* Price */}
          <p
            className="font-[family-name:var(--font-playfair)] text-3xl md:text-4xl font-bold text-white mb-2 transition-colors duration-300"
            style={{}}
          >
            {prices[size.key]}
          </p>

          {/* Volume */}
          <p className="font-[family-name:var(--font-dm-sans)] text-white/30 text-xs tracking-wider">
            {size.ml}
          </p>

          {/* Hover accent line */}
          <div
            className="w-0 group-hover:w-full h-[1px] mx-auto mt-4 transition-all duration-500"
            style={{ backgroundColor: accentColor }}
          />
        </motion.div>
      ))}
    </motion.div>
  );
}
