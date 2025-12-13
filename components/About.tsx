"use client";

import { motion } from "framer-motion";

export default function About() {
  const capabilities = [
    { label: "Smart Bottle", icon: "🧊" },
    { label: "Security & CCTV", icon: "📹" },
    { label: "Robotics R&D", icon: "🤖" },
  ];

  return (
    <section
      id="about"
      className="section-padding bg-gradient-to-b from-black to-red-950/5"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold uppercase text-center mb-16"
        >
          Built by
          <br />
          <span className="text-red-600">Heliophania Anamorphe</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <p className="text-xl text-gray-300 leading-relaxed">
              Heliophania Anamorphe is a UP-registered Pvt Ltd startup building
              hardware products at the intersection of thermal engineering,
              electronics, and everyday lifestyle.
            </p>
            <p className="text-lg text-gray-400">
              Founded by a B.Tech student from CGC Jhanjeri, we start with smart
              cooling & heating bottles and will expand into intelligent
              temperature control devices for homes, offices, and travel.
            </p>
            <div className="pt-4">
              <p className="text-red-600 font-bold text-lg mb-2">Our Mission</p>
              <p className="text-gray-300 text-lg">
                Democratize active cooling & heating for everyday life,
                combining innovation, affordability, and sustainability.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="bg-white/5 border border-gray-700 rounded-2xl p-6">
              <h4 className="text-red-600 font-bold text-sm uppercase mb-4">
                Key Info
              </h4>
              <ul className="space-y-3 text-gray-300">
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">→</span> UP-registered
                  Pvt Ltd company
                </li>
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">→</span> Focus: Hardware,
                  IoT, Robotics
                </li>
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">→</span> Current stage:
                  R&D & Prototyping
                </li>
                <li className="flex gap-3">
                  <span className="text-red-600 font-bold">→</span> Seeking grants,
                  partners, pilots
                </li>
              </ul>
            </div>

            <div>
              <p className="text-red-600 font-bold text-sm uppercase mb-4">
                Capabilities
              </p>
              <div className="grid grid-cols-3 gap-4">
                {capabilities.map((cap, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="bg-gradient-to-br from-red-600/20 to-red-600/5 border border-red-600/30 rounded-xl p-4 text-center"
                  >
                    <div className="text-3xl mb-2">{cap.icon}</div>
                    <p className="text-sm font-semibold text-gray-300">
                      {cap.label}
                    </p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
