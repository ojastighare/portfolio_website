"use client";

import { motion } from "framer-motion";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  Download,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

const socials = [
  {
    title: "GitHub",
    value: "github.com/ojastighare",
    icon: Github,
    link: "https://github.com/ojastighare",
    gradient: "from-gray-700 to-black",
  },
  {
    title: "LinkedIn",
    value: "linkedin.com/in/ojas-tighare",
    icon: Linkedin,
    link: "https://linkedin.com/in/ojas-tighare",
    gradient: "from-blue-600 to-cyan-500",
  },
  {
    title: "Email",
    value: "ojastighare2005@gmail.com",
    icon: Mail,
    link: "mailto:ojastighare2005@gmail.com",
    gradient: "from-pink-500 to-red-500",
  },
  {
    title: "Phone",
    value: "+91 7507760073",
    icon: Phone,
    link: "tel:+917507760073",
    gradient: "from-green-500 to-emerald-600",
  },
];

export default function Socials() {
  return (
    <section
      id="contact"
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
            CONTACT
          </p>

          <h2 className="section-title">
            Let's Build Something
            <span className="gradient-text"> Amazing</span>
          </h2>

          <p className="section-subtitle mt-6">
            Whether it's an internship,
            freelance project,
            startup idea or collaboration,
            I'd love to hear from you.
          </p>

        </motion.div>

        {/* Main Layout */}

        <div className="grid lg:grid-cols-5 gap-8 mt-20">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-[35px] p-10 lg:col-span-2"
          >

            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-violet-600 to-cyan-500 flex items-center justify-center">

              <Sparkles
                className="text-white"
                size={34}
              />

            </div>

            <h3 className="text-4xl font-bold mt-8">
              Available for Opportunities
            </h3>

            <p className="text-gray-300 leading-8 mt-6">
              I'm currently looking for internships,
              freelance work,
              collaborations and exciting software
              engineering opportunities.
            </p>

            <div className="mt-10 space-y-5">

              <div className="flex items-center gap-4">
                <MapPin className="text-cyan-400" />
                <span className="text-gray-300">
                  Nagpur, Maharashtra, India
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Mail className="text-cyan-400" />
                <span className="text-gray-300">
                  ojastighare2005@gmail.com
                </span>
              </div>

              <div className="flex items-center gap-4">
                <Phone className="text-cyan-400" />
                <span className="text-gray-300">
                  +91 7507760073
                </span>
              </div>

            </div>

            <div className="flex gap-4 mt-10">

              <a
                href="mailto:ojastighare2005@gmail.com"
                className="btn-primary flex items-center gap-2"
              >
                <Mail size={18} />
                Email Me
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                className="btn-outline flex items-center gap-2"
              >
                <Download size={18} />
                Resume
              </a>

            </div>

          </motion.div>

          {/* Right */}

          <div className="lg:col-span-3 grid md:grid-cols-2 gap-6">

            {socials.map((item, index) => {

              const Icon = item.icon;

              return (

                <motion.a
                  key={item.title}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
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
                  className="glass rounded-3xl p-8 card-hover block"
                >

                  <div className="flex justify-between">

                    <div
                      className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${item.gradient} flex items-center justify-center`}
                    >
                      <Icon
                        className="text-white"
                        size={28}
                      />
                    </div>

                    <ArrowUpRight
                      className="text-cyan-400"
                    />

                  </div>

                  <h3 className="text-2xl font-bold mt-8">
                    {item.title}
                  </h3>

                  <p className="text-gray-400 mt-4 break-all">
                    {item.value}
                  </p>

                </motion.a>

              );

            })}

          </div>

        </div>

      </div>

    </section>
  );
}