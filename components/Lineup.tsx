"use client";

import { motion } from "framer-motion";

export default function Lineup() {
  const products = [
    {
      name: "Smart Cooling Bottle",
      status: "Flagship · In R&D",
      desc: "The hero product. Active cooling & heating with Peltier tech.",
      icon: "🧊",
    },
    {
      name: "Desk Chiller Dock",
      status: "Concept",
      desc: "Tabletop cooling/heating dock for water bottles & beverages.",
      icon: "❄️",
    },
    {
      name: "Portable Cooler Insert",
      status: "Concept",
      desc: "Compact thermal unit for use in existing coolers & bags.",
      icon: "🎒",
    },
    {
      name: "Robotics & IoT Systems",
      status: "Exploration",
      desc: "Future line of smart home cooling systems & drones.",
      icon: "🤖",
    },
  ];

  return (
    <section className="section-padding bg-gradient-to-b from-black to-red-950/10">
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold uppercase text-center mb-4"
        >
          The Heliophania
          <br />
          <span className="text-red-600">Line-Up</span>
        </motion.h2>
        <p className="text-center text-gray-400 mb-16">(Upcoming)</p>

        <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory scrollbar-hide">
          {products.map((product, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="flex-shrink-0 w-80 bg-white/5 border border-gray-700 rounded-2xl p-8 hover:border-red-600/50 hover:bg-white/10 transition-all duration-300 snap-center"
            >
              <div className="text-6xl mb-4">{product.icon}</div>
              <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
              <p className="text-red-500 text-sm font-semibold mb-4">
                {product.status}
              </p>
              <p className="text-gray-400">{product.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
