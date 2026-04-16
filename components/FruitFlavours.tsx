export default function FruitFlavours() {
  const items = [
    { name: "Mango", half: 400, full: 700 },
    { name: "Strawberry", half: 400, full: 700 },
    { name: "Blueberry", half: 400, full: 700 },
    { name: "Pineapple", half: 400, full: 700 },
    { name: "Fresh Fruit Cake", half: 700, full: 1100 },
    { name: "Kiwi Cake", half: 400, full: 700 },
    { name: "Mixed Fruit Cake", half: 550, full: 1100 },
    { name: "Black Current", half: 400, full: 700 },
    { name: "Jack Fruit", half: 550, full: 1000 },
  ];

  return (
    <section className="relative py-16 px-6">

      <div className="max-w-3xl mx-auto">

        <h2 className="text-xl font-semibold text-[#f5e6e6] mb-8 tracking-widest">
          FRUIT FLAVOURS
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