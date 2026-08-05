"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const navItems = [
  { name: "Home", id: "home" },
  { name: "About", id: "about" },
  { name: "Skills", id: "skills" },
  { name: "Projects", id: "projects" },
  { name: "Experience", id: "experience" },
  { name: "Contact", id: "contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const sections = navItems.map((item) =>
        document.getElementById(item.id)
      );

      let current = "home";
      sections.forEach((section) => {
        if (!section) return;
        const top = section.offsetTop - 120;
        if (window.scrollY >= top) {
          current = section.id;
        }
      });
      setActive(current);
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
    setMenuOpen(false);
  };

  return (
    <header
      style={{
        position: "fixed",
        top: "16px",
        left: "50%",
        transform: "translateX(-50%)",
        width: scrolled ? "92%" : "95%",
        maxWidth: "1100px",
        zIndex: 100,
        transition: "all 0.3s ease",
      }}
    >
      {/* Top Main Navigation Bar */}
      <nav
        style={{
          background: "rgba(11, 15, 38, 0.85)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: "1px solid rgba(255, 255, 255, 0.12)",
          borderRadius: "16px",
          padding: "12px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.5)",
        }}
      >
        {/* Logo */}
        <button
          onClick={() => scrollToSection("home")}
          style={{
            background: "none",
            border: "none",
            fontSize: "1.25rem",
            fontWeight: "bold",
            cursor: "pointer",
            outline: "none",
          }}
        >
          <span className="gradient-text">Ojas's Portfolio</span>
        </button>

        {/* Hamburger / Menu Icon Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
          style={{
            background: "transparent",
            border: "none",
            color: "#ffffff",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "6px",
            borderRadius: "8px",
          }}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {/* Floating Menu Box - Only Appears When Clicking the 3 Lines */}
      {menuOpen && (
        <div
          style={{
            marginTop: "10px",
            background: "rgba(11, 15, 38, 0.95)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
            border: "1px solid rgba(255, 255, 255, 0.12)",
            borderRadius: "16px",
            padding: "20px",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
            boxShadow: "0 15px 35px rgba(0,0,0,0.6)",
            animation: "fadeIn 0.2s ease-in-out",
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              style={{
                background:
                  active === item.id
                    ? "rgba(255, 255, 255, 0.08)"
                    : "transparent",
                color: active === item.id ? "#22d3ee" : "#cbd5e1",
                border: "none",
                textAlign: "left",
                padding: "10px 14px",
                borderRadius: "10px",
                fontSize: "0.95rem",
                fontWeight: active === item.id ? "600" : "500",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              {item.name}
            </button>
          ))}

          {/* Resume Button inside the floating box */}
          <div style={{ paddingTop: "8px" }}>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              style={{
                display: "block",
                textAlign: "center",
                background: "linear-gradient(90deg, #7c3aed, #06b6d4)",
                color: "#ffffff",
                padding: "10px",
                borderRadius: "9999px",
                fontSize: "0.9rem",
                fontWeight: "600",
                textDecoration: "none",
              }}
            >
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}