export default function Dessert() {
  const items = [
    { name: "Waffle / Special Waffle", price: 90 },
    { name: "Jar Cake", price: 150 },
    { name: "Tres Leches", price: 250 },
    { name: "Choco Truffle Hand Cake", price: 120 },
    { name: "Red Velvet Hand Cake", price: 140 },
    { name: "Mousse Cup", price: 90 },
    { name: "Brownie", price: 80 },
    { name: "Donuts", price: 100 },
    { name: "Cup Cake", price: 100 },
    { name: "Mini Cake (Dark / White Vancho)", price: 250 },
    { name: "Cake Pops", price: 60 },
    { name: "Cake Sickles", price: 60 },
    { name: "Tart", price: 40 },
    { name: "Rainbow Shots", price: 150 },
  ];

  return (
    <section className="relative py-16 px-6">

      <div className="max-w-3xl mx-auto">

        <h2 className="text-xl font-semibold text-[#f5e6e6] mb-8 tracking-widest">
          DESSERT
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