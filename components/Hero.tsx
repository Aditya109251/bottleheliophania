"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import dynamic from "next/dynamic";

const BottleScene = dynamic(
  () => import("@/components/3D/BottleScene"),
  {
    ssr: false,
    loading: () => <div className="w-full h-full" />,
  }
);

export default function Hero() {
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.1 + i * 0.15, duration: 0.8 },
    }),
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-gradient-to-br from-black via-black to-red-900/10 pt-24 overflow-hidden flex items-center"
    >
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* LEFT */}
        <motion.div className="space-y-8">
          <motion.h1
            custom={0}
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="text-5xl md:text-7xl font-bold uppercase tracking-tight leading-tight"
          >
            HELIOPHANIA
            <br />
            <span className="text-red-600">ANAMORPHE</span>
          </motion.h1>

          <motion.p
            custom={1}
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="text-xl md:text-2xl text-gray-200 font-medium"
          >
            Smart active-cooling & heating bottles. Coming soon.
          </motion.p>

          <motion.p
            custom={2}
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="text-lg text-gray-400 leading-relaxed max-w-lg"
          >
            Battery-powered Peltier bottle engineered to chill or warm your drink
            anywhere – without a fridge.
          </motion.p>

          <motion.div
            custom={3}
            variants={textVariants}
            initial="hidden"
            animate="visible"
            className="flex gap-4 pt-4 flex-wrap"
          >
            <Link
              href="#contact"
              className="px-8 py-3 bg-red-600 text-white rounded-full font-semibold hover:scale-105 transition"
            >
              Join Early Access
            </Link>

            <a
              href="https://drive.google.com/file/d/1KSN4V3-uR0BBvlMSIuNuXe9r_HxOod8z/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 border-2 border-white text-white rounded-full font-semibold hover:bg-white hover:text-black transition"
            >
              View Deck
            </a>
          </motion.div>
        </motion.div>

        {/* RIGHT */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4, duration: 1 }}
          className="h-96 md:h-[600px] md:sticky md:top-24"
        >
          <BottleScene />
        </motion.div>
      </div>
    </section>
  );
}
