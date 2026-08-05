"use client";

import { motion } from "framer-motion";
import {
  ArrowUp,
  Github,
  Linkedin,
  Mail,
  Heart,
  Sparkles,
} from "lucide-react";

export default function Footer() {
  const scrollTop = () => {
    if (typeof window !== "undefined") {
      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  };

  const links = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#creator" },
    { name: "Experience", href: "#experience" },
    { name: "Contact", href: "#contact" },
  ];

  const socials = [
    {
      icon: Github,
      href: "https://github.com/ojastighare",
    },
    {
      icon: Linkedin,
      href: "https://linkedin.com/in/ojas-tighare",
    },
    {
      icon: Mail,
      href: "mailto:ojastighare2005@gmail.com",
    },
  ];

  return (
    <footer className="relative py-24">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-[40px] p-12 shadow-2xl border border-white/5"
        >
          <div className="grid lg:grid-cols-3 gap-12">
            
            {/* Left Section (About/Logo) */}
            <div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-violet-600 to-cyan-500 flex items-center justify-center">
                  <Sparkles className="text-white" size={20} />
                </div>
                <h2 className="text-4xl font-black">
                  Ojas
                  <span className="gradient-text">.dev</span>
                </h2><br></br>
              </div>

              <p className="text-gray-300 leading-relaxed mt-8 max-w-md">
                Passionate Full Stack Developer focused on building scalable
                applications, beautiful user experiences, and solving real-world
                problems through technology.
              </p><br></br>
            </div>

            {/* Navigation Section (Quick Links) - FIXED LAYOUT */}
            <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
              <h3 className="text-2xl font-bold mb-8 w-full">Quick Links:</h3>
              
              {/* This container uses Tailwind classes AND inline fallbacks */}
              <div
                className="grid grid-cols-2 lg:grid-cols-2 gap-x-6 gap-y-4 md:flex md:flex-col md:items-start"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center", // Centered for Mobile (Default)
                  width: "100%",
                }}
              >
                {links.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="text-gray-400 hover:text-cyan-400 font-medium transition text-base py-1 w-full text-center lg:text-left"
                    style={{
                      display: "block",
                      marginBottom: "10px", // Inline spacing fallback
                    }}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </div>

            {/* Social & Opportunity Section */}
            <div className="text-center lg:text-left flex flex-col items-center lg:items-start">
              <h3 className="text-2xl font-bold mb-8 w-full">Connect</h3>
              <div className="flex gap-5 mb-8 justify-center lg:justify-start">
                {socials.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={index}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Visit Social Profile"
                      className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white hover:bg-cyan-500 hover:border-cyan-500 hover:text-slate-950 transition-all duration-300 hover:scale-110"
                    >
                      <Icon size={24} />
                    </a>
                  );
                })}
              </div>

              <p className="text-gray-400 leading-relaxed max-w-sm">
                Open for internships, freelance work, collaborations, and software
                engineering opportunities.
              </p>
            </div>
          </div>

          {/* Bottom Section (Credits & Scroll Top) */}
          <div className="border-t border-white/10 mt-14 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="flex items-center gap-2.5 text-gray-400 text-sm">
              Made with
              <Heart size={18} className="fill-red-500 text-red-500" />
              by
              <span className="font-semibold text-white">Ojas Tighare</span>
              © {new Date().getFullYear()}
            </p>

            <button
              onClick={scrollTop}
              className="btn-primary flex items-center gap-2 focus:ring-2 focus:ring-cyan-500"
            >
              <ArrowUp size={18} />
              Back to Top
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}