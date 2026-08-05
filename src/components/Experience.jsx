"use client";

import { motion } from "framer-motion";
import {
  GraduationCap,
  Briefcase,
  Code2,
  Rocket,
  Trophy,
  CheckCircle2,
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
    <section id="experience" className="py-28">

      <div className="container">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >

          <p className="text-cyan-400 font-semibold tracking-widest mb-3">
            MY JOURNEY
          </p>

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

        <div className="relative mt-20">

          <div className="absolute left-5 top-0 bottom-0 w-[2px] bg-gradient-to-b from-violet-600 via-cyan-500 to-emerald-500 hidden md:block" />

          <div className="space-y-10">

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
                    delay: index * .1,
                  }}
                  className="glass rounded-3xl p-8 md:ml-16 card-hover relative"
                >

                  <div className="hidden md:flex absolute -left-[52px] top-10 w-10 h-10 rounded-full bg-black items-center justify-center border border-cyan-500">

                    <div className={`w-8 h-8 rounded-full bg-gradient-to-r ${item.gradient}`} />

                  </div>

                  <div className="flex flex-col md:flex-row gap-8">

                    <div
                      className={`w-20 h-20 rounded-3xl bg-gradient-to-r ${item.gradient} flex items-center justify-center shrink-0`}
                    >
                      <Icon className="text-white" size={36} />
                    </div>

                    <div>

                      <span className="inline-block rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-cyan-300 text-sm">
                        {item.year}
                      </span>

                      <h3 className="text-3xl font-bold mt-5">
                        {item.title}
                      </h3>

                      <p className="text-gray-300 leading-8 mt-5">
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
          className="glass rounded-[35px] p-10 mt-24"
        >

          <div className="flex items-center gap-5 mb-10">

            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 flex items-center justify-center">

              <Trophy className="text-white" />

            </div>

            <div>

              <h3 className="text-3xl font-bold">
                Achievements
              </h3>

              <p className="text-gray-400">
                Milestones that define my journey.
              </p>

            </div>

          </div>

          <div className="grid md:grid-cols-2 gap-6">

            {achievements.map((item) => (

              <div
                key={item}
                className="glass rounded-2xl p-6 flex gap-4 items-start card-hover"
              >

                <CheckCircle2
                  className="text-emerald-400 mt-1"
                />

                <p className="text-gray-300">
                  {item}
                </p>

              </div>

            ))}

          </div>

        </motion.div>

      </div>

    </section>
  );
}