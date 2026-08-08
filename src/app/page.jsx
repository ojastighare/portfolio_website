import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Focus from "@/components/Focus";
import Resources from "@/components/Resources";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Socials from "@/components/Socials";
import Footer from "@/components/Footer";
import Skills from "@/components/Skills";


export default function Home() {
  return (
    <main className="min-h-screen bg-[#050816] text-slate-100 overflow-x-hidden">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* About */}
      <About />
      <Skills />

      {/* Current Focus */}
      <Focus />
      

      {/* Preparation Resources */}
      <Resources />

      {/* Content Creator */}
      <Projects />

      {/* Research Internship */}
      <Experience />

      {/* Social Links */}
      <Socials />

      {/* Footer */}
      <Footer />
    </main>
  );
}