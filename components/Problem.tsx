"use client";

import { motion } from "framer-motion";

export default function Problem() {
  const problems = [
    "Extreme heatwave days. Regular bottles can't actively cool.",
    "Students, travellers, delivery workers need chilled water on‑the‑go.",
    "No access to fridge or RO when you're moving.",
    "Existing solutions: heavy, expensive, or require external power.",
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="problem"
      className="section-padding bg-gradient-to-b from-black via-black to-red-950/5"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold uppercase mb-4">
            Heat outside.
            <br />
            <span className="text-red-600">Warm bottle inside.</span>
            <br />
            No fridge around.
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {problems.map((problem, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              className="bg-white/5 border border-red-600/30 rounded-2xl p-6 backdrop-blur-sm hover:border-red-600/60 transition-all duration-300 hover:bg-white/10"
            >
              <p className="text-lg text-gray-200">{problem}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
