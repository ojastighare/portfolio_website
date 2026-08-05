"use client";

import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Database,
  Cloud,
  Brain,
  Monitor,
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
            MY SKILLS
          </p>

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
          </p><br></br>

        </motion.div>

        {/* Skill Cards */}

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8 mt-20">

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
                  delay: index * 0.12,
                }}
                whileHover={{
                  y: -10,
                }}
                className="glass rounded-[30px] overflow-hidden card-hover"
              >

                {/* Header */}

                <div
                  className={`h-28 bg-gradient-to-r ${category.gradient} flex items-center justify-center`}
                >
                  <Icon
                    size={48}
                    className="text-white"
                  />
                </div>

                {/* Content */}

                <div className="p-8">

                  <h3 className="text-2xl font-bold mb-6">
                    {category.title}
                  </h3>

                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">

  {category.skills.map((skill) => (

    <motion.div
      key={skill}
      whileHover={{
        y: -6,
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.96,
      }}
      className="
        rounded-2xl
        border
        border-slate-700
        bg-gradient-to-br
        from-slate-800/90
        to-slate-900/90
        backdrop-blur-xl
        p-4
        text-center
        shadow-xl
        hover:border-cyan-400
        hover:shadow-cyan-500/30
        transition-all
        duration-300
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
          className="glass rounded-[35px] p-12 mt-20 text-center"
        >

          <h3 className="text-3xl font-bold gradient-text">
            Always Exploring New Technologies 🚀
          </h3>

          <p className="text-gray-300 mt-6 max-w-3xl mx-auto leading-8">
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