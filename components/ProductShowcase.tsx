"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import dynamic from "next/dynamic";

const BottleScene = dynamic(
  () => import("@/components/3D/BottleScene"),
  { ssr: false }
);

export default function ProductShowcase() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [50, 0, 0, -50]);

  const features = [
    {
      title: "Active cooling & heating",
      desc: "Powered by TEC/Peltier modules. Chill or warm your drink in minutes.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Food‑grade 304 stainless steel",
      desc: "Safe, durable inner body designed for daily use and longevity.",
      color: "from-slate-400 to-gray-500",
    },
    {
      title: "Rechargeable battery",
      desc: "USB‑C charging. 8–12 hours per charge depending on usage.",
      color: "from-yellow-500 to-orange-500",
    },
    {
      title: "Smart temperature indicator",
      desc: "LED display shows current temp and remaining battery. (Planned)",
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Detachable electronics",
      desc: "Module easily removed for cleaning and maintenance.",
      color: "from-green-500 to-emerald-500",
    },
  ];

  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <section
      id="product"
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
          The Bottle.
          <br />
          <span className="text-red-600">Reimagined.</span>
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div
            style={{ opacity, y }}
            className="lg:sticky lg:top-24 h-96 lg:h-[600px] flex items-center justify-center"
          >
            <BottleScene />
          </motion.div>

          <div className="space-y-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                onHoverStart={() => setActiveFeature(i)}
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className={`p-6 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                  activeFeature === i
                    ? "border-red-600 bg-red-600/10"
                    : "border-gray-700 bg-white/5 hover:border-red-600/50"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-lg bg-gradient-to-br ${feature.color} flex items-center justify-center flex-shrink-0`}
                  >
                    <span className="text-white font-bold text-lg">{i + 1}</span>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-400">{feature.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
