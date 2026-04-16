"use client";

function hexToRgba(hex: string, opacity: number) {
  if (!hex) return `rgba(247, 230, 213, ${opacity})`;

  const clean = hex.replace("#", "");
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);

  if (isNaN(r) || isNaN(g) || isNaN(b)) {
    return `rgba(247, 230, 213, ${opacity})`;
  }

  return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

const themeColors: any = {
  All: "#b29a9a",
  Premium: "#2a1414",
  Fusion: "#5a2b1f",
  Special: "#3b1f2a",
  Fruit:"#c89dca",
  Classic: "#4a2c2c",
  Pastry: "#5a3a2a",
  Dessert: "#d9b08c"
};

export default function MenuGrid({ items, theme }: any) {
  const baseColor = themeColors[theme] || themeColors.All;
  const dripColor = hexToRgba(baseColor, 0.85);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 sm:gap-6">

      {items.map((item: any, i: number) => (
        <div
          key={i}
          className="group relative rounded-3xl overflow-hidden
                     p-5 sm:p-6
                     bg-gradient-to-br from-[#f7e6d5] to-[#f3dcc6]
                     shadow-[0_8px_25px_rgba(0,0,0,0.08)]
                     transition-all duration-300
                     hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(0,0,0,0.15)]"
        >

          {/* DRIP */}
          <div className="absolute top-0 left-0 w-full h-14 sm:h-16 z-20 pointer-events-none">
            <svg
              viewBox="0 0 1440 100"
              className="w-full h-full block"
              preserveAspectRatio="none"
            >
              <path
                d="M0,40 C200,80 400,0 600,40 C800,80 1000,20 1200,60 C1400,100 1440,40 1440,40 L1440,0 L0,0 Z"
                fill={dripColor}
              />
            </svg>
          </div>

          {/* CONTENT */}
          <div className="relative p-3 z-10 text-[#2a1414]">

            {/* NAME */}
            <h3 className="font-semibold text-[15px] sm:text-base tracking-tight">
              {item.name}
            </h3>

            {/* META */}
            <p className="text-xs text-black/50 mt-1">
              {item.category} • {item.flavour}
            </p>

            {/* PRICE BLOCK */}
            <div className="mt-4 space-y-1 text-sm text-black/80">

              {item.price.half && (
                <div className="flex justify-between">
                  <span className="text-black/60">½ KG</span>
                  <span className="font-medium">₹{item.price.half}</span>
                </div>
              )}

              {item.price.full && (
                <div className="flex justify-between">
                  <span className="text-black/60">1 KG</span>
                  <span className="font-medium">₹{item.price.full}</span>
                </div>
              )}

              {item.price.piece && (
                <div className="flex justify-between">
                  <span className="text-black/60">Piece</span>
                  <span className="font-medium">₹{item.price.piece}</span>
                </div>
              )}

            </div>

          </div>

        </div>
      ))}

    </div>
  );
}