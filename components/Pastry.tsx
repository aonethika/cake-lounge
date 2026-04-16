export default function Pastry() {
  const items = [
    { name: "Choco Truffle Pastry", price: 90 },
    { name: "Milky Special Pastry", price: 90 },
    { name: "Redcho Pastry", price: 90 },
    { name: "Choco Reddies Pastry", price: 90 },
    { name: "Red Velvet Pastry", price: 100 },
    { name: "White Vancho Pastry", price: 90 },
    { name: "Cheese Pastry", price: 120 },
    { name: "Full Chocolate Pastry", price: 100 },
    { name: "Praline Red Pastry", price: 100 },
    { name: "DBC Pastry", price: 90 },
    { name: "Black Forest Pastry", price: 60 },
    { name: "White Forest Pastry", price: 60 },
  ];

  return (
    <section className="relative py-16 px-6">

      <div className="max-w-3xl mx-auto">

        <h2 className="text-xl font-semibold text-[#f5e6e6] mb-8 tracking-widest">
          PASTRY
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
                ₹{item.price}
              </div>
            </div>
          ))}

        </div>

      </div>

    </section>
  );
}