"use client";

import { motion } from "framer-motion";

export default function SkillCard({
  icon: Icon,
  title,
  description,
  gradient = "from-violet-600 to-cyan-500",
}) {
  return (
    <motion.div
      whileHover={{
        y: -10,
        scale: 1.03,
      }}
      transition={{ duration: 0.3 }}
      className="glass rounded-3xl overflow-hidden card-hover"
    >
      {/* Header */}
      <div
        className={`h-28 bg-gradient-to-r ${gradient} flex items-center justify-center`}
      >
        <Icon size={46} className="text-white" />
      </div>

      {/* Content */}
      <div className="p-7">
        <h3 className="text-2xl font-bold text-white">
          {title}
        </h3>

        <p className="mt-4 text-gray-300 leading-7">
          {description}
        </p>
      </div>
    </motion.div>
  );
}