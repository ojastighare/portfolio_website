"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Award,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const cards = [
  {
    title: "Education",
    icon: GraduationCap,
    color: "text-cyan-400",
    gradient: "from-cyan-500/20 via-violet-600/20 to-transparent",
    borderColor: "hover:border-cyan-500/50",
    content: (
      <>
        <p className="font-semibold text-white text-lg">
          B.Tech in Computer Science Engineering
        </p>

        <p className="text-gray-300 mt-3 leading-relaxed">
          G H Raisoni College of Engineering,
          <br />
          Nagpur
        </p>

        <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/40 bg-cyan-500/10 px-4 py-2 text-cyan-300 text-sm font-medium shadow-md shadow-cyan-500/10">
          <Sparkles size={14} className="text-cyan-400" />
          Expected Graduation • 2028
        </div>
      </>
    ),
  },

  {
    title: "Experience",
    icon: Briefcase,
    color: "text-emerald-400",
    gradient: "from-emerald-500/20 via-teal-600/20 to-transparent",
    borderColor: "hover:border-emerald-500/50",
    content: (
      <div className="space-y-4">
        {[
          "Full Stack Web Development",
          "Software Engineering Intern at Familo",
          "Built Elder Care Platform (Familo.in)",
          "Developed MealMeter Food Comparison Platform",
          "AI & Data Analytics Learning",
        ].map((item) => (
          <div key={item} className="flex gap-3 items-center">
            <CheckCircle2
              size={18}
              className="text-emerald-400 shrink-0"
            />
            <p className="text-gray-300 text-sm sm:text-base font-medium">{item}</p>
          </div>
        ))}
      </div>
    ),
  },

  {
    title: "Technical Achievements",
    icon: Award,
    color: "text-amber-400",
    gradient: "from-amber-500/20 via-orange-600/20 to-transparent",
    borderColor: "hover:border-amber-500/50",
    content: (
      <div className="space-y-6">
        <div className="p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-amber-500/30 transition duration-300">
          <p className="font-semibold text-white">
            💻 Full Stack Development
          </p>
          <p className="text-gray-300 text-sm mt-1.5 leading-relaxed">
            Developed production-ready full-stack web applications
            using React, Node.js, Express and MongoDB with modern UI.
          </p>
        </div>

        <div className="p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-amber-500/30 transition duration-300">
          <p className="font-semibold text-white">
            📊 Research & Core CS
          </p>
          <p className="text-gray-300 text-sm mt-1.5 leading-relaxed">
            Authored research on AI in Healthcare and built a strong
            foundation in Data Structures, Algorithms and DBMS.
          </p>
        </div>

        <div className="p-3 rounded-2xl bg-white/5 border border-white/5 hover:border-amber-500/30 transition duration-300">
          <p className="font-semibold text-white">
            🚀 Innovation
          </p>
          <p className="text-gray-300 text-sm mt-1.5 leading-relaxed">
            Working on real-world software projects,
            startup products and continuously learning
            modern technologies.
          </p>
        </div>
      </div>
    ),
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="py-28 relative overflow-hidden"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/4 right-0 w-80 h-80 rounded-full bg-cyan-500/10 blur-[130px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-96 h-96 rounded-full bg-violet-600/10 blur-[150px] pointer-events-none" />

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
            <span className="text-xs font-semibold tracking-widest text-cyan-300 uppercase">ABOUT ME</span>
          </div>

          <h2 className="section-title">
            Passionate Developer,
            <span className="gradient-text">
              {" "}Problem Solver
            </span>
          </h2>

          <p className="section-subtitle mt-6">
            I am a passionate Computer Science Engineering student
            specializing in Full Stack Development, Artificial Intelligence,
            and Data Analytics. I enjoy building scalable applications,
            solving real-world problems and continuously learning
            emerging technologies.
          </p>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            ["20+", "Technologies"],
            ["5+", "Projects"],
            ["1+", "Internship"],
            ["100%", "Learning"],
          ].map(([number, label]) => (
            <motion.div
              key={label}
              whileHover={{ y: -8, scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="glass rounded-3xl p-8 text-center border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_0_30px_rgba(6,182,212,0.25)] transition duration-300"
            >
              <h3 className="text-4xl font-black gradient-text">
                {number}
              </h3>
              <p className="text-gray-300 font-medium mt-3">
                {label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-8 mt-16">
          {cards.map((card, index) => {
            const Icon = card.icon;

            return (
              <motion.div
                key={card.title}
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
                  y: -10,
                }}
                className={`glass rounded-3xl p-8 border border-white/10 ${card.borderColor} hover:shadow-2xl transition duration-300 h-full flex flex-col justify-between`}
              >
                <div>
                  <div className="flex items-center gap-5 mb-8">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 border border-white/15 flex items-center justify-center shadow-inner">
                      <Icon
                        className={card.color}
                        size={30}
                      />
                    </div>

                    <h3 className="text-2xl font-bold">
                      {card.title}
                    </h3>
                  </div>

                  {card.content}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}