export default function SpecialCakes() {
  const items = [
    { name: "Choco Almond", half: 450, full: 900 },
    { name: "Choco Delight", half: 450, full: 800 },
    { name: "Fruit & Nut Cake", full: 1200 },
    { name: "Dates Cake", full: 900 },
    { name: "Chess Cake", half: 400, full: 700 },
    { name: "Truffle Silky Cake", half: 450, full: 850 },
    { name: "Mousse Cake", full: 1000 },
    { name: "Oreo Cake", half: 450, full: 800 },
    { name: "Purple Velvet", half: 500, full: 900 },
    { name: "Milky Vancho Cake", half: 450, full: 800 },
    { name: "Mirror Glaze Cake", full: 900 },
  ];

  return (
    <section className="relative py-16 px-6">

      <div className="max-w-3xl mx-auto">

        <h2 className="text-xl font-semibold text-[#f5e6e6] mb-8 tracking-widest">
          SPECIAL CAKES
        </h2>

        <div className="space-y-3">

          {items.map((item, i) => (
            <div
              key={i}
              className="flex justify-between items-center py-3 border-b border-white/10 hover:border-white/30 transition"
            >
              <span className="text-[#f5e6e6] font-medium">
                {item.name}
              </span>

              <div className="text-right text-sm text-[#d8c7c7]">
                {item.half && <div>1/2 KG ₹{item.half}</div>}
                {item.full && <div>1 KG ₹{item.full}</div>}
              </div>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}