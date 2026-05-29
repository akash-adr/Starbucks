"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";

export default function FloatingLogo() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.05], [1, 0.7]);

  return (
    <motion.div
      className="fixed top-6 right-6 z-50 md:top-8 md:right-10"
      style={{ opacity }}
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
    >
      <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden shadow-lg shadow-black/20 ring-1 ring-white/20">
        <Image
          src="/logo.jpg"
          alt="Starbucks"
          width={56}
          height={56}
          className="w-full h-full object-cover"
          priority
        />
      </div>
    </motion.div>
  );
}
