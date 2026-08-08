"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Code2,
  Rocket,
  Trophy,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

const timeline = [
  {
    year: "2024",
    title: "Started B.Tech Journey",
    icon: GraduationCap,
    gradient: "from-violet-600 to-cyan-500",
    description:
      "Started pursuing B.Tech in Computer Science Engineering while building a strong foundation in programming, software engineering and modern technologies.",
  },

  {
    year: "2024",
    title: "Full Stack Development",
    icon: Code2,
    gradient: "from-cyan-500 to-blue-600",
    description:
      "Learned HTML, CSS, JavaScript, React, Node.js, Express and MongoDB while developing complete full-stack applications.",
  },

  {
    year: "2025",
    title: "Real World Projects",
    icon: Briefcase,
    gradient: "from-emerald-500 to-green-600",
    description:
      "Built projects like Familo and MealMeter with modern UI, backend integration and scalable architecture.",
  },

  {
    year: "2026",
    title: "Startup & Innovation",
    icon: Rocket,
    gradient: "from-orange-500 to-red-500",
    description:
      "Contributing to Familo while exploring Artificial Intelligence, Data Analytics and scalable software solutions.",
  },
];

const achievements = [
  "Built Multiple Full Stack Projects",
  "Software Engineering Intern at Familo",
  "Developed the MealMeter Price Comparison Platform",
  "Learning AI & Data Analytics",
];

export default function Experience() {
  return (
    <section id="experience" className="py-28 relative overflow-hidden">
      {/* Ambient Backdrop Orbs */}
      <div className="absolute top-1/3 left-10 w-96 h-96 rounded-full bg-violet-600/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-96 h-96 rounded-full bg-cyan-500/10 blur-[150px] pointer-events-none" />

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
            <span className="text-xs font-semibold tracking-widest text-cyan-300 uppercase">MY JOURNEY</span>
          </div>

          <h2 className="section-title">
            Experience &
            <span className="gradient-text">
              {" "}Growth
            </span>
          </h2>

          <p className="section-subtitle mt-6">
            My journey from learning programming fundamentals
            to developing real-world applications and contributing
            to innovative software projects.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative mt-16">
          <div className="absolute left-5 md:left-8 top-4 bottom-4 w-[2px] bg-gradient-to-b from-violet-600 via-cyan-500 to-emerald-500 hidden md:block opacity-60" />

          <div className="space-y-8">
            {timeline.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{
                    opacity: 0,
                    x: -40,
                  }}
                  whileInView={{
                    opacity: 1,
                    x: 0,
                  }}
                  viewport={{
                    once: true,
                  }}
                  transition={{
                    delay: index * 0.1,
                  }}
                  whileHover={{
                    x: 6,
                  }}
                  className="glass rounded-3xl p-8 md:ml-20 border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_15px_35px_rgba(6,182,212,0.15)] transition duration-300 relative"
                >
                  {/* Glowing Node Marker */}
                  <div className="hidden md:flex absolute -left-[54px] top-10 w-10 h-10 rounded-full bg-slate-950 items-center justify-center border-2 border-cyan-400 shadow-[0_0_15px_rgba(6,182,212,0.5)] z-20">
                    <div className={`w-5 h-5 rounded-full bg-gradient-to-r ${item.gradient}`} />
                  </div>

                  <div className="flex flex-col md:flex-row gap-6 items-start md:items-center">
                    <div
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-gradient-to-r ${item.gradient} flex items-center justify-center shrink-0 shadow-lg shadow-cyan-500/20`}
                    >
                      <Icon className="text-white" size={32} />
                    </div>

                    <div>
                      <span className="inline-flex rounded-full border border-cyan-500/40 bg-cyan-500/10 px-3.5 py-1 text-cyan-300 text-xs font-semibold uppercase tracking-wider">
                        {item.year}
                      </span>

                      <h3 className="text-2xl sm:text-3xl font-bold text-white mt-3">
                        {item.title}
                      </h3>

                      <p className="text-gray-300 leading-relaxed mt-3 text-base sm:text-lg">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Achievements */}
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
          className="glass rounded-[35px] p-8 sm:p-10 mt-20 border border-white/10 hover:border-amber-500/40 shadow-2xl transition duration-300"
        >
          <div className="flex items-center gap-5 mb-8">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/30 shrink-0">
              <Trophy className="text-white" size={30} />
            </div>

            <div>
              <h3 className="text-2xl sm:text-3xl font-bold text-white">
                Achievements
              </h3>

              <p className="text-gray-400 text-sm sm:text-base">
                Milestones that define my journey.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {achievements.map((item) => (
              <motion.div
                key={item}
                whileHover={{ y: -4, scale: 1.01 }}
                className="glass rounded-2xl p-5 flex gap-4 items-center border border-white/10 hover:border-emerald-400/50 hover:bg-emerald-500/5 transition duration-300"
              >
                <CheckCircle2
                  className="text-emerald-400 shrink-0"
                  size={20}
                />

                <p className="text-gray-200 font-semibold text-base">
                  {item}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}