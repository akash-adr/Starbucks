"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative w-full py-24 md:py-32 lg:py-40"
      style={{
        zIndex: 2,
        background: "linear-gradient(180deg, #0a0a0a 0%, #fefcf9 8%, #fefcf9 92%, #fefcf9 100%)",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20">
        {/* Section Label */}
        <motion.div
          className="text-center mb-16 md:mb-20"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-[family-name:var(--font-dm-sans)] text-xs tracking-[0.4em] uppercase text-[#006241] mb-4">
            Our Story
          </p>
          <h2 className="font-[family-name:var(--font-playfair)] text-4xl md:text-5xl lg:text-6xl font-bold text-[#1a1a1a]">
            About Us
          </h2>
          <div className="w-12 h-[2px] bg-[#006241] mx-auto mt-6" />
        </motion.div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-black/10">
              <Image
                src="/about.jpg"
                alt="Starbucks café experience"
                width={800}
                height={600}
                className="w-full h-auto object-cover"
              />
              {/* Subtle overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
            </div>
            {/* Decorative accent */}
            <div
              className="absolute -bottom-4 -right-4 w-24 h-24 rounded-2xl -z-10 opacity-20"
              style={{ backgroundColor: "#006241" }}
            />
          </motion.div>

          {/* Content Card */}
          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="bg-white rounded-3xl p-8 md:p-10 lg:p-12 shadow-xl shadow-black/5 border border-gray-100/50">
              <p className="font-[family-name:var(--font-cormorant)] text-lg md:text-xl text-[#1a1a1a]/80 leading-relaxed mb-6">
                At Starbucks, every cup is crafted to create more than just coffee — it&apos;s
                about creating moments of connection, comfort, and inspiration. From rich
                handcrafted espresso beverages to refreshing seasonal favorites, Starbucks
                blends premium ingredients, innovation, and passion to deliver a unique café
                experience loved around the world. Every drink is thoughtfully prepared to
                bring people together in warm, welcoming spaces designed for conversation,
                creativity, and everyday moments.
              </p>
              <p className="font-[family-name:var(--font-cormorant)] text-lg md:text-xl text-[#1a1a1a]/80 leading-relaxed">
                Driven by a commitment to quality and community, Starbucks continues to
                redefine modern coffee culture through ethically sourced coffee, customer-first
                experiences, and innovative beverage creations. Whether it&apos;s a smooth Iced
                Caffè Latte, a bold espresso, or a refreshing fruit beverage, Starbucks
                focuses on delivering premium taste with every sip while creating an atmosphere
                where people can relax, recharge, and connect.
              </p>

              {/* Decorative bottom accent */}
              <div className="flex items-center gap-3 mt-8 pt-6 border-t border-gray-100">
                <div className="w-8 h-8 rounded-full overflow-hidden">
                  <Image
                    src="/logo.jpg"
                    alt="Starbucks"
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-[family-name:var(--font-dm-sans)] text-xs tracking-[0.2em] uppercase text-[#006241] font-medium">
                    Starbucks
                  </p>
                  <p className="font-[family-name:var(--font-dm-sans)] text-[10px] text-gray-400 tracking-wider">
                    Since 1971
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
