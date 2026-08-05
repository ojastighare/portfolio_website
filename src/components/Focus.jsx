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

        <div className="grid md:grid-cols-2 gap-8 mt-20">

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
                  y: -10,
                }}
                className="glass rounded-[30px] overflow-hidden card-hover"
              >

                {/* Top */}

                <div
                  className={`h-32 bg-gradient-to-r ${item.gradient} flex items-center justify-center relative`}
                >

                  <Sparkles
                    className="absolute text-white/20"
                    size={70}
                  />

                  <Icon
                    size={52}
                    className="text-white z-10"
                  />

                </div>

                {/* Body */}

                <div className="p-8">

                  <h3 className="text-2xl font-bold">

                    {item.title}

                  </h3>

                  <p className="text-gray-300 leading-8 mt-5">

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