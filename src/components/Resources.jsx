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
      className="py-28"
    >
      <div className="container">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto"
        >

          <p className="text-cyan-400 font-semibold tracking-widest mb-3">
            EXPERTISE
          </p>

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

        <div className="grid md:grid-cols-2 gap-8 mt-20">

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
                  delay: index * .1,
                }}
                whileHover={{
                  y: -10,
                }}
                className="glass rounded-[30px] overflow-hidden card-hover"
              >

                {/* Header */}

                <div
                  className={`h-36 bg-gradient-to-br ${item.gradient} relative flex items-center justify-center`}
                >

                  <Sparkles
                    className="absolute text-white/20"
                    size={70}
                  />

                  <Icon
                    size={55}
                    className="text-white z-10"
                  />

                </div>

                {/* Body */}

                <div className="p-8">

                  <div className="flex justify-between items-start">

                    <h3 className="text-2xl font-bold">
                      {item.title}
                    </h3>

                    <ArrowUpRight
                      className="text-cyan-400"
                    />

                  </div>

                  <p className="text-gray-300 leading-8 mt-5">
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
          className="glass rounded-[35px] p-12 mt-20 text-center"
        >

          <div className="flex justify-center mb-5">

            <div className="w-16 h-16 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 flex items-center justify-center">

              <Sparkles className="text-white" />

            </div>

          </div>

          <h3 className="text-4xl font-bold mb-6">

            Never Stop Learning 🚀

          </h3>

          <p className="text-gray-300 max-w-3xl mx-auto leading-8">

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