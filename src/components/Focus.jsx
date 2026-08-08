"use client";

import { motion } from "framer-motion";
import {
  Globe,
  Brain,
  Database,
  Smartphone,
  Sparkles,
} from "lucide-react";

const focusItems = [
  {
    title: "Full Stack Development",
    icon: Globe,
    gradient: "from-violet-600 to-cyan-500",
    description:
      "Building scalable, secure and responsive web applications using React, Next.js, Node.js, Express and MongoDB.",
  },

  {
    title: "Artificial Intelligence",
    icon: Brain,
    gradient: "from-pink-500 to-purple-600",
    description:
      "Exploring Machine Learning, Generative AI and intelligent systems while integrating AI-powered features into applications.",
  },

  {
    title: "Data Analytics",
    icon: Database,
    gradient: "from-emerald-500 to-green-600",
    description:
      "Working with SQL, PostgreSQL and Python to analyse data, create dashboards and generate meaningful insights.",
  },

  {
    title: "UI / UX Design",
    icon: Smartphone,
    gradient: "from-orange-500 to-red-500",
    description:
      "Designing responsive interfaces with Tailwind CSS, Framer Motion and modern UI principles focused on performance and usability.",
  },
];

export default function Focus() {
  return (
    <section
      id="focus"
      className="py-28 relative overflow-hidden"
    >
      {/* Background Ambient Orbs */}
      <div className="absolute top-1/2 right-10 w-96 h-96 rounded-full bg-cyan-500/10 blur-[150px] pointer-events-none" />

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
            Areas of
            <span className="gradient-text">
              {" "}Expertise
            </span>
          </h2>

          <p className="section-subtitle mt-6">
            My primary areas of interest where I continuously
            learn, build and improve through real-world projects
            and practical development experience.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 gap-8 mt-16">
          {focusItems.map((item, index) => {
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
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -8,
                }}
                className="glass rounded-[30px] overflow-hidden border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_15px_40px_rgba(6,182,212,0.2)] transition duration-300 flex flex-col justify-between"
              >
                {/* Top */}
                <div
                  className={`h-32 bg-gradient-to-r ${item.gradient} flex items-center justify-center relative overflow-hidden shadow-inner`}
                >
                  <Sparkles
                    className="absolute text-white/20"
                    size={70}
                  />

                  <Icon
                    size={52}
                    className="text-white z-10 drop-shadow-md"
                  />
                </div>

                {/* Body */}
                <div className="p-8">
                  <h3 className="text-2xl sm:text-3xl font-black gradient-text tracking-wide">
                    {item.title}
                  </h3>

                  <p className="text-gray-300 leading-relaxed mt-4 text-base sm:text-lg">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}