export default function ClassicFlavours() {
  const items = [
    { name: "Pista Nut", half: 450, full: 900 },
    { name: "Red Velvet", half: 500, full: 900 },
    { name: "Vanilla Cake", half: 400, full: 750 },
    { name: "White Forest", half: 380, full: 600 },
    { name: "White Truffle", half: 400, full: 750 },
    { name: "White Vancho", half: 400, full: 750 },
    { name: "Barbie Cake", full: 1500 },
    { name: "Black Forest", half: 350, full: 600 },
    { name: "Butterscotch", half: 450, full: 800 },
    { name: "Caramel", half: 450, full: 800 },
    { name: "Choco Bubbles", half: 500, full: 900 },
    { name: "Chocolate Truffle", half: 400, full: 750 },
    { name: "German Forest", half: 450, full: 800 },
    { name: "Nutty Bubble", half: 500, full: 900 },
    { name: "Dark Vancho", half: 400, full: 750 },
  ];

  return (
    <section className="relative py-16 px-6">

      <div className="max-w-3xl mx-auto">

        <h2 className="text-xl font-semibold text-[#f5e6e6] mb-8 tracking-widest">
          CLASSIC FLAVOURS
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