"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Award,
  CheckCircle2,
} from "lucide-react";

const cards = [
  {
    title: "Education",
    icon: GraduationCap,
    color: "text-cyan-400",
    content: (
      <>
        <p className="font-semibold text-white">
          B.Tech in Computer Science Engineering
        </p>

        <p className="text-gray-400 mt-3">
          G H Raisoni College of Engineering,
          <br />
          Nagpur
        </p>

        <div className="mt-6 inline-flex rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-cyan-300 text-sm">
          Expected Graduation • 2028
        </div>
      </>
    ),
  },

  {
    title: "Experience",
    icon: Briefcase,
    color: "text-emerald-400",
    content: (
      <div className="space-y-4">
        {[
          "Full Stack Web Development",
          "Software Engineering Intern at Familo",
          "Built Elder Care Platform (Familo.in)",
          "Developed MealMeter Food Comparison Platform",
          "AI & Data Analytics Learning",
        ].map((item) => (
          <div key={item} className="flex gap-3">
            <CheckCircle2
              size={18}
              className="text-emerald-400 mt-1 shrink-0"
            />
            <p className="text-gray-300">{item}</p>
          </div>
        ))}
      </div>
    ),
  },

  {
    title: "Technical Achievements",
    icon: Award,
    color: "text-yellow-400",
    content: (
      <div className="space-y-6">

        <div>
          <p className="font-semibold text-white">
            💻 Full Stack Development
          </p>

          <p className="text-gray-400 mt-2">
            Developed production-ready full-stack web applications
            using React, Node.js, Express and MongoDB with modern UI.
          </p>
        </div>

        <div>
          <p className="font-semibold text-white">
            📊 Research & Core CS
          </p>

          <p className="text-gray-400 mt-2">
            Authored research on AI in Healthcare and built a strong
            foundation in Data Structures, Algorithms and DBMS.
          </p>
        </div>

        <div>
          <p className="font-semibold text-white">
            🚀 Innovation
          </p>

          <p className="text-gray-400 mt-2">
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
      className="py-28"
    >
      <div className="container">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >

          <p className="text-cyan-400 font-semibold tracking-widest mb-3">
            ABOUT ME
          </p>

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
          </p><br></br>

        </motion.div>

        {/* Stats */}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
        >

          {[
            ["20+", "Technologies"],
            ["5+", "Projects"],
            ["1+", "Internship"],
            ["100%", "Learning"],
          ].map(([number, label]) => (

            <motion.div
              key={label}
              whileHover={{ y: -8 }}
              className="glass rounded-3xl p-8 text-center card-hover"
            >

              <h3 className="text-4xl font-bold gradient-text">
                {number}
              </h3>

              <p className="text-gray-400 mt-3">
                {label}
              </p>

            </motion.div>

          ))}

        </motion.div>

        {/* Cards */}

        <div className="grid lg:grid-cols-3 gap-8 mt-20">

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
                className="glass rounded-3xl p-8 card-hover h-full"
              >

                <div className="flex items-center gap-5 mb-8">

                  <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center">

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

              </motion.div>

            );

          })}

        </div>

      </div>
    </section>
  );
}