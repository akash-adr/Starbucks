"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Footer() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const links = [
    { label: "Mocha Frappuccino", id: "mocha" },
    { label: "Strawberry Acai Lemonade", id: "strawberry" },
    { label: "Iced Caffè Latte", id: "latte" },
  ];

  return (
    <footer
      className="relative w-full pt-20 pb-10"
      style={{
        zIndex: 2,
        background: "linear-gradient(180deg, #fefcf9 0%, #1e3932 15%, #1a1a1a 100%)",
      }}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12">
        {/* Logo */}
        <motion.div
          className="flex justify-center mb-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="w-16 h-16 rounded-full overflow-hidden shadow-lg shadow-black/30 ring-1 ring-white/10">
            <Image
              src="/logo.jpg"
              alt="Starbucks"
              width={64}
              height={64}
              className="w-full h-full object-cover"
            />
          </div>
        </motion.div>

        {/* Quote */}
        <motion.p
          className="font-[family-name:var(--font-cormorant)] italic text-xl md:text-2xl text-white/50 text-center max-w-xl mx-auto mb-12 leading-relaxed"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          &ldquo;In every cup of coffee, there is a story waiting to be told.&rdquo;
        </motion.p>

        {/* Divider */}
        <div className="w-12 h-[1px] bg-white/10 mx-auto mb-10" />

        {/* Quick Links */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className="font-[family-name:var(--font-dm-sans)] text-sm text-white/40 hover:text-white/80 tracking-wider transition-colors duration-300 cursor-pointer uppercase"
            >
              {link.label}
            </button>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="w-full h-[1px] bg-white/5 mb-8" />

        {/* Credit */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <p className="font-[family-name:var(--font-dm-sans)] text-xs text-white/25 tracking-[0.2em] uppercase">
            Powered by{" "}
            <span className="text-white/40">Akash Rajarathinam</span>
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
