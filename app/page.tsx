"use client";

import { useEffect, useState } from "react";
import Drip from "@/components/Drip";
import MenuTabs from "@/components/MenuTabs";
import Title from "@/components/Title";
import StickyFooter from "@/components/Footer";

export default function Home() {
  const [theme, setTheme] = useState("All");
  const [showApp, setShowApp] = useState(false);

  const dripColors: any = {
    All: "#b29a9a",
    Premium: "#2a1414",
    Fusion: "#5a2b1f",
    Fruit:"#c89dca",
    Special: "#3b1f2a",
    Classic: "#4a2c2c",
    Pastry: "#5a3a2a",
    Dessert: "#3a2a1a"
  };

  useEffect(() => {
    const t = setTimeout(() => setShowApp(true), 2200);
    return () => clearTimeout(t);
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[rgb(86,12,12)] text-white">

      
      <div className="absolute top-0 left-0 w-full z-0">
        <Drip color={dripColors[theme]} />
      </div>
      <StickyFooter hidden={!showApp} />

      {/* SPLASH TITLE */}
      {!showApp && (
        <div className="absolute inset-0 flex items-center justify-center px-4 z-20">
          <Title />
        </div>
      )}

      {/* APP */}
      {showApp && (
        <div className="relative z-10 flex flex-col min-h-screen">
          <MenuTabs setTheme={setTheme} theme={theme} />
        </div>
      )}

    </main>
  );
}