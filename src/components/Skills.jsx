"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Cloud,
  Brain,
  Monitor,
  Sparkles,
} from "lucide-react";

const skillCategories = [
  {
    title: "Frontend",
    icon: Monitor,
    gradient: "from-violet-600 to-cyan-500",
    skills: [
      "React.js",
      "Next.js",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Bootstrap",
      "Responsive Design",
    ],
  },

  {
    title: "Backend",
    icon: Server,
    gradient: "from-cyan-500 to-blue-600",
    skills: [
      "Node.js",
      "Express.js",
      "Django",
      "Flask",
      "REST APIs",
    ],
  },

  {
    title: "Programming",
    icon: Code2,
    gradient: "from-pink-500 to-purple-600",
    skills: [
      "Python",
      "C++",
      "C",
      "JavaScript",
    ],
  },

  {
    title: "Database",
    icon: Database,
    gradient: "from-emerald-500 to-green-600",
    skills: [
      "MongoDB",
      "MySQL",
      "PostgreSQL",
      "SQLite",
      "DynamoDB",
    ],
  },

  {
    title: "Cloud & Tools",
    icon: Cloud,
    gradient: "from-orange-500 to-red-500",
    skills: [
      "AWS",
      "Git",
      "GitHub",
      "Postman",
      "Google Analytics",
    ],
  },

  {
    title: "AI & Analytics",
    icon: Brain,
    gradient: "from-indigo-500 to-violet-600",
    skills: [
      "Machine Learning",
      "Artificial Intelligence",
      "SQL",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-28 relative overflow-hidden"
    >
      {/* Background Ambient Orbs */}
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
            <span className="text-xs font-semibold tracking-widest text-cyan-300 uppercase">MY SKILLS</span>
          </div>

          <h2 className="section-title">
            Technical
            <span className="gradient-text">
              {" "}Expertise
            </span>
          </h2>

          <p className="section-subtitle mt-6">
            I enjoy building scalable applications using modern
            technologies across frontend, backend, databases,
            cloud platforms and AI.
          </p>
        </motion.div>

        {/* Skill Cards Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-16">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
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
                className="glass rounded-[30px] overflow-hidden border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_15px_40px_rgba(6,182,212,0.25)] transition duration-300 flex flex-col justify-between"
              >
                {/* Header Banner */}
                <div
                  className={`h-28 bg-gradient-to-r ${category.gradient} flex items-center justify-center relative overflow-hidden shadow-inner`}
                >
                  <div className="absolute inset-0 bg-black/10" />
                  <Icon
                    size={48}
                    className="text-white relative z-10 drop-shadow-lg"
                  />
                </div>

                {/* Content */}
                <div className="p-8 flex-1 flex flex-col justify-between">
                  {/* CATEGORY TITLE WITH GRADIENT-TEXT EFFECT (MATCHING EXPERTISE SCREENSHOT) */}
                  <h3 className="text-3xl font-black text-center mb-6 gradient-text tracking-wide">
                    {category.title}
                  </h3>

                  {/* Technologies Grid */}
                  <div className="grid grid-cols-2 gap-3">
                    {category.skills.map((skill) => (
                      <motion.div
                        key={skill}
                        whileHover={{
                          y: -3,
                          scale: 1.03,
                        }}
                        whileTap={{
                          scale: 0.97,
                        }}
                        className="
                          rounded-xl
                          border
                          border-white/10
                          bg-slate-950/60
                          backdrop-blur-md
                          py-3
                          px-3
                          text-center
                          shadow-md
                          hover:border-cyan-400/60
                          hover:bg-cyan-500/10
                          hover:shadow-cyan-500/20
                          transition-all
                          duration-300
                          flex
                          items-center
                          justify-center
                        "
                      >
                        <span className="text-sm font-semibold text-gray-200">
                          {skill}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Section */}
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
          transition={{
            delay: 0.3,
          }}
          className="glass rounded-[35px] p-10 sm:p-12 mt-16 text-center border border-white/10 hover:border-violet-500/40 shadow-2xl transition duration-300"
        >
          <div className="w-14 h-14 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 flex items-center justify-center mx-auto mb-6 shadow-lg shadow-violet-600/30">
            <Sparkles size={24} className="text-white" />
          </div>

          <h3 className="text-3xl sm:text-4xl font-black gradient-text">
            Always Exploring New Technologies 🚀
          </h3>

          <p className="text-gray-300 mt-6 max-w-3xl mx-auto leading-relaxed text-base sm:text-lg">
            I believe technology evolves every day. I continuously
            improve my skills through real-world projects,
            research, internships and hands-on development to
            become a better Full Stack Software Engineer.
          </p>
        </motion.div>

      </div>
    </section>
  );
}