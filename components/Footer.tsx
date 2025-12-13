"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-red-600/20 py-12 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        {/* Left side - text */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center md:text-left"
        >
          <p className="text-gray-400 text-sm">
            © {currentYear} Heliophania Anamorphe Pvt Ltd.
            <br />
            All rights reserved.
          </p>
        </motion.div>

        {/* Right side - links */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.8 }}
          viewport={{ once: true }}
          className="flex gap-6 text-sm text-gray-400 flex-wrap justify-center"
        >
          <Link href="#problem" className="hover:text-red-600 transition-colors">
            Problem
          </Link>
          <Link href="#product" className="hover:text-red-600 transition-colors">
            Product
          </Link>
          <Link href="#roadmap" className="hover:text-red-600 transition-colors">
            Roadmap
          </Link>
          <Link href="#about" className="hover:text-red-600 transition-colors">
            About
          </Link>
          <Link href="#contact" className="hover:text-red-600 transition-colors">
            Contact
          </Link>
        </motion.div>
      </div>
    </footer>
  );
}
