"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function SocialCard({
  icon: Icon,
  title,
  username,
  description,
  color,
  href,
}) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{
        y: -8,
      }}
      className={`neo-card ${color} p-7 block`}
    >
      <div className="flex justify-between">

        <div className="w-14 h-14 rounded-full bg-white border-2 border-black flex items-center justify-center shadow-[4px_4px_0px_black]">
          <Icon size={28} />
        </div>

        <ArrowUpRight />
      </div>

      <h3 className="text-2xl font-black mt-6">
        {title}
      </h3>

      <p className="font-semibold">
        {username}
      </p>

      <p className="mt-4 text-gray-700">
        {description}
      </p>
    </motion.a>
  );
}