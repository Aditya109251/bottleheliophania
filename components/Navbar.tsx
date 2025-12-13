"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: "Problem", href: "#problem" },
    { name: "Product", href: "#product" },
    { name: "Roadmap", href: "#roadmap" },
    { name: "About", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md z-50 border-b border-red-600/20">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo + Brand Name */}
        <Link href="#hero" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
          <div className="relative w-10 h-10">
          <Image
    src="/logo.png"
    alt="Heliophania Logo"
    fill
    className="object-contain rounded-full"
    priority
    sizes="(max-width: 768px) 32px, 40px"
  />
</div>

          <span className="text-white font-bold text-sm tracking-wide hidden sm:inline">
            HELIOPHANIA ANAMORPHE
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-8 items-center">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-gray-300 hover:text-red-600 transition-colors text-sm font-medium"
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#contact"
            className="px-6 py-2 bg-red-600 text-white rounded-full font-semibold hover:scale-105 hover:shadow-lg hover:shadow-red-600/50 transition-all duration-300"
          >
            Join Early Access
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white hover:text-red-600 transition-colors"
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16M4 18h16"
            />
          </svg>
        </button>
      </div>

      {/* Mobile Navigation Dropdown */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden bg-black border-t border-red-600/20 p-6 space-y-4"
        >
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block text-gray-300 hover:text-red-600 py-2 transition-colors font-medium"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <Link
            href="#contact"
            className="block w-full px-6 py-3 bg-red-600 text-white text-center rounded-full font-semibold hover:bg-red-700 transition-colors mt-4"
            onClick={() => setIsOpen(false)}
          >
            Join Early Access
          </Link>
        </motion.div>
      )}
    </nav>
  );
}
