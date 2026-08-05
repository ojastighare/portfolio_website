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
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind",
    ],

    gradient:
      "from-violet-600 via-purple-500 to-cyan-500",

    live: "https://familo.in/",
    github: "#",

    featured: true,
  },

  {
    title: "MealMeter",

    subtitle: "Food Price Comparison",

    description:
      "Compares food prices across multiple food delivery platforms helping users discover the best deals with a modern user experience.",

    tech: [
      "React",
      "JavaScript",
      "REST API",
      "CSS",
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
      "Next.js",
      "Tailwind",
      "Framer Motion",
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
    <section id="projects" className="py-28">

      <div className="container">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >

          <p className="text-cyan-400 font-semibold tracking-wider mb-3">
            PORTFOLIO
          </p>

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

        <div className="grid lg:grid-cols-2 gap-8 mt-20">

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
                delay: index * .15,
              }}
              whileHover={{
                y: -10,
              }}
              className="glass rounded-[30px] overflow-hidden card-hover"
            >

              {/* Gradient Header */}

              <div
                className={`h-56 bg-gradient-to-br ${project.gradient} relative flex items-center justify-center`}
              >

                <Sparkles
                  size={80}
                  className="text-white/20 absolute"
                />

                <div className="text-center">

                  <p className="uppercase tracking-[4px] text-sm text-white/80">
                    {project.subtitle}
                  </p>

                  <h3 className="text-5xl font-black text-white mt-3">
                    {project.title}
                  </h3>

                </div>

                {project.featured && (
                  <span className="absolute top-5 right-5 rounded-full bg-white/20 backdrop-blur-lg px-4 py-2 text-sm text-white">
                    ⭐ Featured
                  </span>
                )}

              </div>

              {/* Content */}

              <div className="p-8">

                <p className="text-gray-300 leading-8">
                  {project.description}
                </p>

                {/* Technologies */}

                {/* Technologies */}

<div className="mt-8">
  <h4 className="text-cyan-400 font-semibold mb-5 tracking-wide">
    Technologies Used
  </h4>

  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
    {project.tech.map((tech) => (
      <motion.div
        key={tech}
        whileHover={{
          scale: 1.06,
          y: -4,
        }}
        className="
          rounded-2xl
          border border-white/10
          bg-gradient-to-br
          from-slate-800/80
          to-slate-900/80
          backdrop-blur-lg
          py-4
          text-center
          shadow-lg
          hover:border-cyan-400
          hover:shadow-cyan-500/30
          transition-all
        "
      >
        <span className="font-semibold text-gray-200">
          {tech}
        </span>
      </motion.div>
    ))}
  </div>
</div>

                {/* Buttons */}

                <div className="flex gap-4 mt-10">

                  <a
                    href={project.live}
                    target="_blank"
                    className="btn-primary flex items-center gap-2"
                  >
                    <ExternalLink size={18} />
                    Live Demo
                  </a>

                  <a
                    href={project.github}
                    target="_blank"
                    className="btn-outline flex items-center gap-2"
                  >
                    <Github size={18} />
                    GitHub
                  </a>

                </div>

                {/* Footer */}

                <div className="mt-10 flex justify-between items-center">

                  <span className="text-gray-500 text-sm">
                    {project.tech.length} Technologies
                  </span>

                  <ArrowUpRight
                    className="text-cyan-400"
                    size={24}
                  />

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
}