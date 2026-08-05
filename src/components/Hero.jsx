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
      className="relative min-h-screen flex items-center overflow-hidden"
    >
      {/* Background Blur */}
      <div className="absolute -top-40 left-10 w-80 h-80 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-cyan-500/20 blur-[150px]" />

      <div className="container mx-auto px-6 lg:px-12">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
          >

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: .2 }}
              className="inline-flex items-center gap-2 glass rounded-full px-5 py-2 mb-8"
            >
              <Sparkles className="text-violet-400" size={18} />

              <span className="text-sm text-gray-300">
                Hello, I'm
              </span>
            </motion.div>

            <h1 className="text-5xl md:text-7xl xl:text-8xl font-black leading-tight">

              <span className="gradient-text">
                Ojas Tighare</span>

            </h1>

            <div className="mt-7 text-2xl md:text-3xl font-semibold text-cyan-400 h-12">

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

            <p className="mt-8 text-gray-300 leading-8 text-lg max-w-2xl">

              Passionate Computer Science Engineering undergraduate specializing
              in full-stack web development. Equipped with hands-on software
              engineering internship and project experience in backend
              integration, frontend UI updates, and implementing Google
              Analytics for traffic tracking.

              <br /><br />

              Grounded in a strong foundation of Python, C++, and relational
              databases. Recognized as a quick learner with proven
              problem-solving abilities, excelling in collaborative,
              fast-paced environments and adapting easily to emerging
              technologies.

            </p>

            {/* Buttons */}

            <div className="flex flex-wrap gap-5 mt-12">

              <a
                href="/resume.pdf"
                className="btn-primary flex items-center gap-3"
              >
                <Download size={18} />
                Download Resume
              </a>

              <a
                href="#contact"
                className="btn-outline flex items-center gap-3"
              >
                Contact Me
              </a>

            </div>

            {/* Social */}

            <div className="flex gap-5 mt-12">

              <a
                href="https://github.com/ojastighare"
                target="_blank"
                className="glass p-4 rounded-2xl hover:scale-110 transition duration-300 hover:shadow-[0_0_25px_rgba(124,58,237,.4)]"
              >
                <Github />
              </a>

              <a
                href="https://linkedin.com/in/ojas-tighare"
                target="_blank"
                className="glass p-4 rounded-2xl hover:scale-110 transition duration-300 hover:shadow-[0_0_25px_rgba(6,182,212,.4)]"
              >
                <Linkedin />
              </a>

              <a
                href="mailto:ojastighare2005@gmail.com"
                className="glass p-4 rounded-2xl hover:scale-110 transition duration-300 hover:shadow-[0_0_25px_rgba(34,197,94,.4)]"
              >
                <Mail />
              </a>

            </div>

          </motion.div>

          {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 70 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
            className="relative flex justify-center"
          >

            {/* Glow */}

            <div className="absolute w-[420px] h-[420px] rounded-full bg-violet-600/20 blur-[120px]" />

            {/* ULTIMATE PERFECT CIRCLE CROPPING */}
            {/* The absolute width/height and overflow-hidden guarantees the circle. */}
            <div className="glass rounded-full p-4 relative overflow-hidden flex items-center justify-center 
              w-[320px] h-[320px] 
              sm:w-[380px] sm:h-[380px] 
              xl:w-[420px] xl:h-[420px]
            ">

              <Image
                src="/profile.png"
                alt="Ojas Tighare"
                width={380}
                height={500}
            
                className="rounded-3xl object-cover"
              />

            </div>

            {/* Floating Card */}

            <motion.div
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 4,
              }}
              className="absolute -bottom-6 -left-4 glass rounded-2xl px-6 py-4"
            >
              <p className="text-sm text-gray-400">
                Experience
              </p>

              <h3 className="font-bold text-xl">
                Full Stack Development
              </h3>

            </motion.div>

            <motion.div
              animate={{
                y: [0, 15, 0],
              }}
              transition={{
                repeat: Infinity,
                duration: 5,
              }}
              className="absolute top-5 -right-4 glass rounded-2xl px-6 py-4"
            >
              <p className="text-sm text-gray-400">
                Focus
              </p>

              <h3 className="font-bold">
                React • Next.js
              </h3>

            </motion.div>

          </motion.div>

        </div>

          {/* Scroll */}

        <motion.div
          animate={{ y: [0, 12, 0] }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2"
        >
          <ArrowDown
            className="text-cyan-400"
            size={34}
          />
        </motion.div>

      </div>

    </section>
  );
}