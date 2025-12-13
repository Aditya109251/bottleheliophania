"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Roadmap() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });
  const width = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const milestones = [
    {
      quarter: "2025 Q1–Q2",
      title: "R&D Phase",
      items: [
        "Thermal simulations & FEA",
        "Component selection & sourcing",
        "Prototype design finalization",
      ],
    },
    {
      quarter: "2025 Q3",
      title: "First Prototype",
      items: [
        "Lab prototype assembly",
        "Performance testing",
        "Safety & temperature validation",
      ],
    },
    {
      quarter: "2025 Q4",
      title: "MVP + Pilots",
      items: [
        "Improved prototype iteration",
        "Pilot user testing (50–100 units)",
        "Feedback & refinements",
      ],
    },
    {
      quarter: "2026",
      title: "Production",
      items: [
        "Small-batch manufacturing",
        "Early market launch (subject to funding)",
        "Scaling & distribution",
      ],
    },
  ];

  return (
    <section
      id="roadmap"
      ref={containerRef}
      className="section-padding bg-black relative"
    >
      <div className="max-w-7xl mx-auto px-6">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-5xl md:text-6xl font-bold uppercase text-center mb-20"
        >
          Roadmap to
          <br />
          <span className="text-red-600">Launch</span>
        </motion.h2>

        <div className="space-y-12">
          <div className="relative h-1 bg-gray-800 rounded-full overflow-hidden">
            <motion.div
              style={{ width }}
              className="h-full bg-gradient-to-r from-red-600 to-red-500"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((milestone, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-gray-700 rounded-2xl p-6 hover:border-red-600/50 hover:bg-white/10 transition-all duration-300"
              >
                <div className="text-red-600 font-bold text-sm mb-3 uppercase">
                  {milestone.quarter}
                </div>
                <h3 className="text-2xl font-bold mb-4">{milestone.title}</h3>
                <ul className="space-y-2">
                  {milestone.items.map((item, j) => (
                    <li key={j} className="text-gray-400 flex items-start gap-2">
                      <span className="text-red-600 mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
