"use client";

import { motion } from "framer-motion";

export default function FloatingShape({
  className,
  color = "bg-yellow-300",
}) {
  return (
    <motion.div
      animate={{
        y: [0, -15, 0],
      }}
      transition={{
        repeat: Infinity,
        duration: 3,
      }}
      className={`
        absolute
        rounded-full
        border-4
        border-black
        ${color}
        ${className}
      `}
    />
  );
}