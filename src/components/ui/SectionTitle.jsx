"use client";

import { motion } from "framer-motion";

export default function SectionTitle({
  title,
  subtitle,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: .6,
      }}
      viewport={{
        once: true,
      }}
      className="text-center mb-16"
    >
      <h2 className="section-title">
        {title}
      </h2>

      {subtitle && (
        <p className="section-subtitle max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}