"use client";

import { motion } from "framer-motion";

export default function Title() {
  return (
    <div className="text-center">

      <motion.h1
        initial={{ opacity: 0, scale: 0.8, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-3xl sm:text-5xl font-bold tracking-widest text-[#f5e6e6]"
      >
        CAKE LOUNGE
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.7 }}
        transition={{ delay: 0.6, duration: 1 }}
        className="mt-2 text-xs sm:text-sm tracking-widest text-white/70"
      >
        Quality is our recipe
      </motion.p>

      {/* subtle glow line */}
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "60%" }}
        transition={{ delay: 0.8, duration: 1 }}
        className="h-[2px] bg-white/20 mx-auto mt-4"
      />

    </div>
  );
}