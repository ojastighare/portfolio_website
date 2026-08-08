"use client";

import { motion } from "framer-motion";
import {
  Laptop,
  Database,
  Brain,
  BadgeCheck,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const resources = [
  {
    title: "Full Stack Development",
    description:
      "Building scalable and responsive web applications using React, Next.js, Node.js, Express and MongoDB with modern UI/UX principles.",

    icon: Laptop,

    gradient: "from-violet-600 via-purple-500 to-cyan-500",
  },

  {
    title: "Data Analytics",

    description:
      "Working with SQL, PostgreSQL and Python to analyse data and create meaningful business insights.",

    icon: Database,

    gradient: "from-cyan-500 to-blue-600",
  },

  {
    title: "Artificial Intelligence",

    description:
      "Exploring Machine Learning, Generative AI and intelligent systems through research and practical implementation.",

    icon: Brain,

    gradient: "from-pink-500 via-purple-500 to-violet-600",
  },

  {
    title: "Continuous Learning",

    description:
      "Regularly completing certifications, documentation, open-source learning and hands-on projects to stay updated with modern technologies.",

    icon: BadgeCheck,

    gradient: "from-emerald-500 to-green-600",
  },
];

export default function Resources() {
  return (
    <section
      id="resources"
      className="py-28 relative overflow-hidden"
    >
      {/* Background Ambient Orbs */}
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-violet-600/10 blur-[150px] pointer-events-none" />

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
            <span className="text-xs font-semibold tracking-widest text-cyan-300 uppercase">EXPERTISE</span>
          </div>

          <h2 className="section-title">
            Always
            <span className="gradient-text">
              {" "}Learning
            </span>
          </h2>

          <p className="section-subtitle mt-6">
            I continuously improve my technical expertise through
            practical projects, certifications and exploring
            emerging technologies.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          {resources.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{
                  opacity: 0,
                  y: 40,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: index * 0.1,
                }}
                whileHover={{
                  y: -8,
                }}
                className="glass rounded-[30px] overflow-hidden border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_15px_40px_rgba(6,182,212,0.2)] transition duration-300 flex flex-col justify-between"
              >
                {/* Header */}
                <div
                  className={`h-36 bg-gradient-to-br ${item.gradient} relative flex items-center justify-center overflow-hidden shadow-inner`}
                >
                  <Sparkles
                    className="absolute text-white/20"
                    size={70}
                  />

                  <Icon
                    size={55}
                    className="text-white z-10 drop-shadow-md"
                  />
                </div>

                {/* Body */}
                <div className="p-8">
                  <div className="flex justify-between items-start">
                    <h3 className="text-2xl sm:text-3xl font-black gradient-text tracking-wide">
                      {item.title}
                    </h3>

                    <ArrowUpRight
                      className="text-cyan-400 shrink-0 mt-1"
                    />
                  </div>

                  <p className="text-gray-300 leading-relaxed mt-4 text-base sm:text-lg">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{
            opacity: 0,
            y: 40,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          className="glass rounded-[35px] p-10 sm:p-12 mt-16 text-center border border-white/10 hover:border-cyan-500/40 shadow-2xl transition duration-300"
        >
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-cyan-500/30">
              <Sparkles className="text-white" size={28} />
            </div>
          </div>

          <h3 className="text-3xl sm:text-4xl font-black gradient-text">
            Never Stop Learning 🚀
          </h3>

          <p className="text-gray-300 max-w-3xl mx-auto leading-relaxed mt-6 text-base sm:text-lg">
            Technology evolves every day, and so do I.
            I enjoy building impactful products,
            learning new frameworks,
            contributing to open-source,
            and continuously improving my problem-solving skills.
          </p>
        </motion.div>

      </div>
    </section>
  );
}