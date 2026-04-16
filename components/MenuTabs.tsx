"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MenuGrid from "./MenuGrid";
import menuData from "../data/menuData.json";

export default function MenuTabs({ setTheme }: any) {
  const [theme, setLocalTheme] = useState("All");
  const [search, setSearch] = useState("");
  const [flavour, setFlavour] = useState("All");

  const tabs = ["All", "Premium", "Fusion", "Special","Fruit", "Classic", "Pastry", "Dessert"];

  const flavours = ["All", "Chocolate", "Fruit", "Berry", "Nut", "Classic"];

  const filtered = menuData.filter((item: any) => {
    const matchTheme = theme === "All" || item.category === theme;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchFlavour = flavour === "All" || item.flavour === flavour;

    return matchTheme && matchSearch && matchFlavour;
  });

  const handleClick = (t: string) => {
    setTheme?.(t);
    setLocalTheme(t);
  };

  return (
    <section className="px-4 sm:px-6 py-24 sm:py-40">

      {/* TABS */}
      <div className="flex flex-wrap gap-2 justify-center mb-5">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => handleClick(t)}
            className={`px-4 py-2 rounded-full text-sm transition
              ${theme === t
                ? "bg-white text-black"
                : "bg-white/10 text-white border border-white/10"
              }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* FLAVOUR */}
      <div className="flex flex-wrap gap-2 justify-center mb-5">
        {flavours.map((f) => (
          <button
            key={f}
            onClick={() => setFlavour(f)}
            className={`px-3 py-1 rounded-full text-xs transition
              ${flavour === f
                ? "bg-rose-200 text-black"
                : "bg-white/10 text-white"
              }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* SEARCH */}
      <div className="flex justify-center mb-8">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search cakes..."
          className="w-full max-w-md px-4 py-2 rounded-full bg-white/10 text-white"
        />
      </div>

      {/* GRID */}
      <AnimatePresence mode="wait">
        <motion.div
          key={theme + search + flavour}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <MenuGrid items={filtered} theme={theme} />
        </motion.div>
      </AnimatePresence>

    </section>
  );
}