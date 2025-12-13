"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    whatsapp: "",
    userType: "student",
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setError("");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to save. Please try again.");
      }

      setSubmitted(true);
      setForm({ name: "", email: "", whatsapp: "", userType: "student" });
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err: any) {
      setError(err.message || "Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="section-padding bg-gradient-to-b from-black via-red-950/5 to-black"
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
            Be an Early
            <br />
            <span className="text-red-600">Tester</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Join our waitlist. Be among the first to try the next-gen smart
            bottle.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-lg mx-auto bg-white/5 border border-gray-700 rounded-3xl p-8 space-y-6"
        >
          <div>
            <label htmlFor="name" className="block text-sm font-semibold mb-2">
              Name
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              required
              disabled={loading}
              className="w-full bg-white/10 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition-colors disabled:opacity-50"
              placeholder="Your name"
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-semibold mb-2">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              required
              disabled={loading}
              className="w-full bg-white/10 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition-colors disabled:opacity-50"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <label
              htmlFor="whatsapp"
              className="block text-sm font-semibold mb-2"
            >
              WhatsApp (Optional)
            </label>
            <input
              id="whatsapp"
              type="tel"
              name="whatsapp"
              value={form.whatsapp}
              onChange={handleChange}
              disabled={loading}
              className="w-full bg-white/10 border border-gray-600 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-600 transition-colors disabled:opacity-50"
              placeholder="+91 XXXXX XXXXX"
            />
          </div>

          <div>
            <label
              htmlFor="userType"
              className="block text-sm font-semibold mb-2"
            >
              I am a:
            </label>
            <select
              id="userType"
              name="userType"
              value={form.userType}
              onChange={handleChange}
              disabled={loading}
              className="w-full bg-white/10 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-600 transition-colors disabled:opacity-50 appearance-none cursor-pointer"
              style={{
                colorScheme: "dark",
              }}
            >

              <option value="student">Student</option>
              <option value="working-professional">
                Working Professional
              </option>
              <option value="founder">Founder / Entrepreneur</option>
              <option value="investor">Investor</option>
              <option value="researcher">Researcher / Engineer</option>
              <option value="traveller">Traveller</option>
              <option value="other">Other</option>
            </select>
          </div>

          {error && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-red-400 text-center text-sm font-semibold"
            >
              ✗ {error}
            </motion.p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-red-600 text-white font-bold py-4 rounded-full hover:scale-105 hover:shadow-lg hover:shadow-red-600/50 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Joining..." : "Join Waitlist"}
          </button>

          {submitted && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-green-400 text-center text-sm font-semibold"
            >
              ✓ You're on the list! We'll reach out soon.
            </motion.p>
          )}
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16 flex justify-center gap-8"
        >
          <Link
            href="https://www.linkedin.com/company/heliophania-anamorphe-pvt-ltd/ "
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-red-600 transition-colors text-2xl font-bold"
            aria-label="LinkedIn"
          >
            in
          </Link>
          <Link
            href="https://instagram.com/heliophania.anamorphe"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-red-600 transition-colors text-2xl"
            aria-label="Instagram"
          >
            📷
          </Link>
          <Link
            href="mailto:hello@heliophania.anamorphe@proton.me"
            className="text-gray-400 hover:text-red-600 transition-colors text-2xl"
            aria-label="Email"
          >
            📧
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
