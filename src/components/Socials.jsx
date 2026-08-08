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
    gradient: "from-slate-700 to-slate-900",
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
      className="py-28 relative overflow-hidden"
    >
      {/* Background Ambient Glows */}
      <div className="absolute top-1/3 right-10 w-96 h-96 rounded-full bg-violet-600/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-cyan-500/10 blur-[150px] pointer-events-none" />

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
            <span className="text-xs font-semibold tracking-widest text-cyan-300 uppercase">CONTACT</span>
          </div>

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
        <div className="grid lg:grid-cols-5 gap-8 mt-16">

          {/* Left Panel */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="glass rounded-[35px] p-8 sm:p-10 lg:col-span-2 border border-white/10 shadow-2xl flex flex-col justify-between"
          >
            <div>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-600/30">
                <Sparkles
                  className="text-white"
                  size={28}
                />
              </div>

              <h3 className="text-3xl sm:text-4xl font-black text-white mt-6 leading-tight">
                Available for Opportunities
              </h3>

              <p className="text-gray-300 leading-relaxed mt-4 text-base">
                I'm currently looking for internships,
                freelance work,
                collaborations and exciting software
                engineering opportunities.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 border border-white/5">
                  <MapPin className="text-cyan-400 shrink-0" size={20} />
                  <span className="text-gray-200 text-sm font-medium">
                    Nagpur, Maharashtra, India
                  </span>
                </div>

                <div className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 border border-white/5">
                  <Mail className="text-cyan-400 shrink-0" size={20} />
                  <span className="text-gray-200 text-sm font-medium">
                    ojastighare2005@gmail.com
                  </span>
                </div>

                <div className="flex items-center gap-4 p-3 rounded-2xl bg-white/5 border border-white/5">
                  <Phone className="text-cyan-400 shrink-0" size={20} />
                  <span className="text-gray-200 text-sm font-medium">
                    +91 7507760073
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4 mt-8 pt-6 border-t border-white/10">
              <a
                href="mailto:ojastighare2005@gmail.com"
                className="btn-primary flex items-center gap-2 text-sm"
              >
                <Mail size={16} />
                Email Me
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline flex items-center gap-2 text-sm"
              >
                <Download size={16} />
                Resume
              </a>
            </div>
          </motion.div>

          {/* Right Panel - Social Cards */}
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
                    delay: index * 0.1,
                  }}
                  whileHover={{
                    y: -8,
                  }}
                  className="glass rounded-3xl p-8 border border-white/10 hover:border-cyan-400/50 hover:shadow-[0_15px_35px_rgba(6,182,212,0.2)] transition duration-300 block flex flex-col justify-between"
                >
                  <div className="flex justify-between items-center">
                    <div
                      className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${item.gradient} flex items-center justify-center shadow-md`}
                    >
                      <Icon
                        className="text-white"
                        size={26}
                      />
                    </div>

                    <ArrowUpRight
                      className="text-cyan-400 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                      size={24}
                    />
                  </div>

                  <div className="mt-8">
                    <h3 className="text-2xl font-bold text-white">
                      {item.title}
                    </h3>

                    <p className="text-gray-300 mt-2 text-sm break-all font-medium">
                      {item.value}
                    </p>
                  </div>
                </motion.a>
              );
            })}
          </div>

        </div>

      </div>

    </section>
  );
}