"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  Sparkles,
} from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        paddingTop: "6rem",
        paddingBottom: "5rem",
      }}
    >
      {/* Background Blur Orbs */}
      <div
        style={{
          position: "absolute",
          top: "-10rem",
          left: "50%",
          transform: "translateX(-50%)",
          width: "24rem",
          height: "24rem",
          borderRadius: "50%",
          backgroundColor: "rgba(124, 58, 237, 0.2)",
          filter: "blur(140px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          top: "33%",
          left: "20%",
          width: "20rem",
          height: "20rem",
          borderRadius: "50%",
          backgroundColor: "rgba(6, 182, 212, 0.15)",
          filter: "blur(130px)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: "2.5rem",
          right: "20%",
          width: "24rem",
          height: "24rem",
          borderRadius: "50%",
          backgroundColor: "rgba(34, 197, 94, 0.15)",
          filter: "blur(150px)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: "1100px",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "1.5rem",
          paddingRight: "1.5rem",
          position: "relative",
          zIndex: 10,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          textAlign: "center",
        }}
      >
        {/* CENTERED CIRCULAR PROFILE PHOTO WITH COMPACT ATTRACTIVE DUAL-RING FRAME */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            position: "relative",
            marginBottom: "2.5rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            width: "100%",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          {/* Main Photo Frame Wrapper - Compact Shorter Size */}
          <div
            className="w-56 h-56 sm:w-64 sm:h-64 md:w-72 md:h-72"
            style={{
              position: "relative",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              margin: "0 auto",
            }}
          >
            {/* Outer Soft Ambient Glow */}
            <div
              style={{
                position: "absolute",
                inset: "-8px",
                borderRadius: "50%",
                background: "radial-gradient(circle, rgba(124,58,237,0.45) 0%, rgba(6,182,212,0.35) 60%, transparent 100%)",
                filter: "blur(18px)",
                zIndex: 0,
              }}
            />

            {/* Outer Counter-Clockwise Dashed Accent Orbit Ring */}
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
              style={{
                position: "absolute",
                inset: "-12px",
                borderRadius: "50%",
                border: "2px dashed rgba(6, 182, 212, 0.45)",
                boxShadow: "0 0 15px rgba(6, 182, 212, 0.2)",
                zIndex: 1,
              }}
            />

            {/* Inner Clockwise Vibrant Gradient Ring (Snug & Tight) */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 14, ease: "linear" }}
              style={{
                position: "absolute",
                inset: "-4px",
                borderRadius: "50%",
                background: "conic-gradient(from 0deg, #7c3aed, #06b6d4, #22c55e, #f59e0b, #7c3aed)",
                padding: "2.5px",
                boxShadow: "0 0 25px rgba(124, 58, 237, 0.5)",
                zIndex: 2,
              }}
            />

            {/* Glass Border Ring Layer */}
            <div
              style={{
                position: "relative",
                width: "100%",
                height: "100%",
                padding: "4px",
                borderRadius: "50%",
                background: "rgba(11, 15, 38, 0.9)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                boxShadow: "0 15px 35px rgba(0, 0, 0, 0.6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 3,
              }}
            >
              {/* Inner Circular Photo Container - 100% CIRCULAR CROPPING */}
              <div
                style={{
                  position: "relative",
                  width: "100%",
                  height: "100%",
                  borderRadius: "50%",
                  overflow: "hidden",
                  border: "2px solid rgba(255, 255, 255, 0.3)",
                  backgroundColor: "#050816",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  aspectRatio: "1 / 1",
                }}
              >
                <Image
                  src="/profile.png"
                  alt="Ojas Tighare"
                  width={300}
                  height={300}
                  priority
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    objectPosition: "top",
                    borderRadius: "50%",
                    display: "block",
                    aspectRatio: "1 / 1",
                  }}
                />
              </div>
            </div>
          </div>

          {/* CENTERED BADGES ROW - DIRECTLY BELOW PROFILE PHOTO */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              gap: "0.75rem",
              marginTop: "1.75rem",
              width: "100%",
            }}
          >
            {/* Badge 1: Experience */}
            <div
              className="glass"
              style={{
                borderRadius: "9999px",
                padding: "0.5rem 1.25rem",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                border: "1px solid rgba(255, 255, 255, 0.15)",
                boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
              }}
            >
              <span style={{ fontSize: "0.75rem", color: "#94a3b8", fontWeight: 500 }}>Experience:</span>
              <span style={{ fontSize: "0.85rem", color: "#ffffff", fontWeight: 700 }}>Full Stack Dev</span>
            </div>

            {/* Badge 2: Focus */}
            <div
              className="glass"
              style={{
                borderRadius: "9999px",
                padding: "0.5rem 1.25rem",
                display: "flex",
                alignItems: "center",
                gap: "0.4rem",
                border: "1px solid rgba(6, 182, 212, 0.35)",
                boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
              }}
            >
              <span style={{ fontSize: "0.75rem", color: "#94a3b8", fontWeight: 500 }}>Focus:</span>
              <span style={{ fontSize: "0.85rem", color: "#22d3ee", fontWeight: 700 }}>React • Next.js</span>
            </div>

            {/* Badge 3: Status */}
            <div
              className="glass"
              style={{
                borderRadius: "9999px",
                padding: "0.5rem 1.25rem",
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                border: "1px solid rgba(34, 197, 94, 0.4)",
                boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
              }}
            >
              <span style={{ width: "0.5rem", height: "0.5rem", borderRadius: "50%", backgroundColor: "#4ade80", display: "inline-block" }} />
              <span style={{ fontSize: "0.85rem", color: "#6ee7b7", fontWeight: 600 }}>Open to work</span>
            </div>
          </motion.div>
        </motion.div>

        {/* HERO TEXT CONTENT - CENTERED */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            maxWidth: "900px",
            width: "100%",
          }}
        >
          {/* Greeting Badge */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              borderRadius: "9999px",
              padding: "0.5rem 1.25rem",
              marginBottom: "1.5rem",
            }}
          >
            <Sparkles className="text-violet-400" size={18} />
            <span style={{ fontSize: "0.875rem", color: "#cbd5e1" }}>Hello, I'm</span>
          </motion.div>

          {/* Name Heading */}
          <h1
            style={{
              fontSize: "clamp(3rem, 7vw, 5.5rem)",
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: "-0.02em",
              marginBottom: "1rem",
            }}
          >
            <span className="gradient-text">Ojas Tighare</span>
          </h1>

          {/* Typewriter Subtitle */}
          <div
            style={{
              marginTop: "0.75rem",
              fontSize: "clamp(1.5rem, 3.5vw, 2.25rem)",
              fontWeight: 600,
              color: "#22d3ee",
              height: "3rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "React Developer",
                2000,
                "Next.js Developer",
                2000,
                "Software Engineer",
                2000,
              ]}
              wrapper="span"
              speed={40}
              repeat={Infinity}
            />
          </div>

          {/* Bio */}
          <p
            style={{
              marginTop: "1.5rem",
              color: "#cbd5e1",
              lineHeight: 1.8,
              fontSize: "1.125rem",
              maxWidth: "750px",
              marginLeft: "auto",
              marginRight: "auto",
              textAlign: "center",
            }}
          >
            Passionate Computer Science Engineering undergraduate specializing
            in full-stack web development. Equipped with hands-on software
            engineering internship and project experience in backend
            integration, frontend UI updates, and implementing Google
            Analytics for traffic tracking.
            <br />
            <br />
            Grounded in a strong foundation of Python, C++, and relational
            databases with proven problem-solving abilities in collaborative environments.
          </p>

          {/* Buttons */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              gap: "1.25rem",
              marginTop: "2.5rem",
            }}
          >
            <a
              href="/resume.pdf"
              className="btn-primary"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.75rem",
                boxShadow: "0 10px 25px rgba(124, 58, 237, 0.4)",
              }}
            >
              <Download size={18} />
              Download Resume
            </a>

            <a
              href="#contact"
              className="btn-outline"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.75rem",
              }}
            >
              Contact Me
            </a>
          </div>

          {/* Social Links */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              gap: "1.25rem",
              marginTop: "2.5rem",
            }}
          >
            <a
              href="https://github.com/ojastighare"
              target="_blank"
              rel="noopener noreferrer"
              className="glass"
              style={{
                padding: "1rem",
                borderRadius: "1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
              }}
            >
              <Github />
            </a>

            <a
              href="https://linkedin.com/in/ojas-tighare"
              target="_blank"
              rel="noopener noreferrer"
              className="glass"
              style={{
                padding: "1rem",
                borderRadius: "1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
              }}
            >
              <Linkedin />
            </a>

            <a
              href="mailto:ojastighare2005@gmail.com"
              className="glass"
              style={{
                padding: "1rem",
                borderRadius: "1rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.3s ease",
              }}
            >
              <Mail />
            </a>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          style={{
            marginTop: "4rem",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <ArrowDown className="text-cyan-400" size={32} />
        </motion.div>

      </div>
    </section>
  );
}