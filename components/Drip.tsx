"use client";

import { motion } from "framer-motion";

export default function Drip({ color }: { color: string }) {
  return (
    <motion.svg
      viewBox="0 0 1440 220"
      preserveAspectRatio="none"
      className="absolute top-0 left-0 w-full h-[140px] sm:h-[180px] md:h-[220px] pointer-events-none"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: -10, opacity: 1 }}
      transition={{ duration: 1.1, ease: "easeOut" }}
    >
      <motion.path
        d="M0,80 C180,160 360,40 540,100 C720,160 900,60 1080,120 C1260,180 1440,80 1440,80 L1440,0 L0,0 Z"
        fill={color}
        animate={{ y: [0, 4, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.svg>
  );
}