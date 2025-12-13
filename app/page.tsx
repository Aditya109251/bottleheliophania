import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Problem from "@/components/Problem";
import ProductShowcase from "@/components/ProductShowcase";
import Lineup from "@/components/Lineup";
import Roadmap from "@/components/Roadmap";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black">
      <Navbar />
      <Hero />
      <Problem />
      <ProductShowcase />
      <Lineup />
      <Roadmap />
      <About />
      <Contact />
      <Footer />
    </main>
  );
}
