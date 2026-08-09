"use client";

import { motion } from "framer-motion";
import {
  ExternalLink,
  Github,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const projects = [
  {
    title: "Familo.in",
    subtitle: "Elder Care Platform",
    description:
      "A complete elder care platform helping families book trusted companions for hospital visits, travel assistance, special occasions, invoice management and AI-powered visit summaries.",

    tech: [
      "React, ",
      "Node.js, ",
      "Express, ",
      "MongoDB,",
      "Tailwind.",
    ],

    gradient:
      "from-violet-600 via-purple-500 to-cyan-500",

    live: "https://familo.in/",
    github: "#",

    featured: true,
  },

  {
    title: "Real Estate RAG Chatbot",

    subtitle: "AI Property Assistant",

    description:
      "An intelligent RAG-based AI chatbot for real estate that processes property documents, extracts data via PDFPlumber, and enables semantic vector search and automated query resolution.",

    tech: [
      "Ollama, ",
      "ChromaDB, ",
      "LangChain, ",
      "Flask, ",
      "FastEmbed, ",
      "PDFPlumber, ",
      "REST API, ",
      "Python3, ",
      "HTML5, ",
      "JavaScript, ",
      "CSS3. ",
    ],

    gradient:
      "from-pink-500 via-purple-600 to-indigo-600",

    live: "#",

    github: "https://github.com/ojastighare/real_estate_chatbot",

    featured: true,
  },

  {
    title: "MealMeter",

    subtitle: "Food Price Comparison",

    description:
      "Compares food prices across multiple food delivery platforms helping users discover the best deals with a modern user experience.",

    tech: [
      "React, ",
      "JavaScript, ",
      "REST API",
      "CSS.",
    ],

    gradient:
      "from-cyan-500 to-blue-600",

    live:
      "https://mealmeter-app.netlify.app/",

    github:
      "https://github.com/ojastighare/Mealmeter-App-The-ultimate-app-for-food-price-comparison-of-different-platforms",

    featured: false,
  },

  {
    title: "Portfolio",

    subtitle: "Developer Portfolio",

    description:
      "Modern portfolio developed using Next.js, Tailwind CSS and Framer Motion with responsive layouts and premium UI.",

    tech: [
      "Next.js, ",
      "Tailwind, ",
      "Framer Motion.",
    ],

    gradient:
      "from-emerald-500 to-green-600",

    live: "#",

    github: "#",

    featured: false,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-28 relative overflow-hidden">
      {/* Background Ambient Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-violet-600/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-[150px] pointer-events-none" />

      <div className="container relative z-10">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 mb-4 border border-cyan-500/30">
            <Sparkles size={14} className="text-cyan-400" />
            <span className="text-xs font-semibold tracking-wider text-cyan-300 uppercase">PORTFOLIO</span>
          </div>

          <h2 className="section-title">
            Featured
            <span className="gradient-text"> Projects</span>
          </h2>

          <p className="section-subtitle mt-6">
            A selection of projects showcasing my experience in
            Full Stack Development, UI/UX, backend integration
            and scalable web applications.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid lg:grid-cols-2 gap-8 mt-16">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{
                opacity: 0,
                y: 50,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
              }}
              whileHover={{
                y: -10,
              }}
              className="glass rounded-[30px] overflow-hidden border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_20px_40px_rgba(6,182,212,0.2)] transition duration-300 flex flex-col justify-between"
            >
              {/* Gradient Header */}
              <div
                className={`h-56 bg-gradient-to-br ${project.gradient} relative flex items-center justify-center overflow-hidden shadow-inner`}
              >
                <Sparkles
                  size={80}
                  className="text-white/20 absolute"
                />

                <div className="text-center px-4 relative z-10">
                  <p className="uppercase tracking-[4px] text-xs font-bold text-white/90">
                    {project.subtitle}
                  </p>

                  <h3 className="text-3xl sm:text-4xl font-black text-white mt-2 drop-shadow-md tracking-wide">
                    {project.title}
                  </h3>
                </div>

                {project.featured && (
                  <span className="absolute top-5 right-5 rounded-full bg-slate-950/60 border border-white/20 backdrop-blur-lg px-3.5 py-1.5 text-xs font-semibold text-amber-300 flex items-center gap-1.5 shadow-lg">
                    ⭐ Featured
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="mb-4">
                    <p className="text-xs font-extrabold uppercase tracking-widest text-cyan-400">
                      {project.subtitle}
                    </p>
                    <h4 className="text-2xl sm:text-3xl font-black gradient-text mt-1 tracking-wide">
                      {project.title}
                    </h4>
                  </div>

                  <p className="text-gray-300 leading-relaxed text-base sm:text-lg">
                    {project.description}
                  </p>
                </div>

                {/* Technologies */}
                <div className="mt-8">
                  <h4 className="text-cyan-400 font-semibold text-sm mb-4 tracking-wide uppercase">
                    Technologies Used :
                  </h4>

                  <div className="flex flex-wrap gap-2.5">
                    {project.tech.map((tech) => (
                      <motion.span
                        key={tech}
                        whileHover={{
                          scale: 1.05,
                          y: -2,
                        }}
                        className="
                          rounded-xl
                          border border-white/10
                          bg-slate-900/60
                          backdrop-blur-md
                          px-3.5
                          py-2
                          text-xs
                          font-semibold
                          text-gray-200
                          shadow-md
                          hover:border-cyan-400/50
                          hover:bg-cyan-500/10
                          transition-all
                        "
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-white/10">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex items-center gap-2 text-sm"
                  >
                    <ExternalLink size={16} />
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline flex items-center gap-2 text-sm"
                  >
                    <Github size={16} />
                    GitHub
                  </a>
                </div>

                {/* Card Footer */}
                <div className="mt-6 flex justify-between items-center text-xs text-gray-400 font-medium">
                  <span>{project.tech.length} Technologies</span>
                  <ArrowUpRight className="text-cyan-400" size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}