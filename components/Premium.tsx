export default function Premium() {
  const items = [
    { name: "Australian Milky", half: 550, full: 1000 },
    { name: "Royal Truffle", half: 550, full: 1000 },
    { name: "Fudge and Nut", full: 900 },
    { name: "Lotus Biscoff Cake", full: 1200 },
    { name: "Rainbow", full: 900 },
    { name: "Nutty Nutella", full: 1200 },
    { name: "Kit Kat Cake", full: 1200 },
    { name: "Death By Chocolate", half: 480, full: 950 },
    { name: "Cheese Cake", full: 1200 },
    { name: "Tender Coconut Cake", full: 1000 },
    { name: "Full Chocolate", half: 500, full: 900 },
    { name: "Mango Galaxy", half: 500, full: 900 },
    { name: "Praline Red", half: 550, full: 1000 },
    { name: "Ferrero Rocher", full: 1400 },
    { name: "Opera", half: 500, full: 1000 },
    { name: "Gyaan Chocolate", full: 1200 },
    { name: "Honey Nut", half: 550, full: 1000 },
    { name: "Royal Noor", half: 550, full: 1000 },
  ];

  return (
    <section className="relative py-16 px-6">

      <div className="max-w-3xl mx-auto">

        {/* HEADER */}
        <h2 className="text-xl font-semibold text-[#f5e6e6] mb-8 tracking-widest">
          PREMIUM CAKES
        </h2>

        {/* LIST */}
        <div className="space-y-3">

          {items.map((item, i) => (
            <div
              key={i}
              className="flex justify-between items-center py-3
                         border-b border-white/10
                         hover:border-white/30
                         transition"
            >

              {/* NAME */}
              <span className="text-[#f5e6e6] font-medium">
                {item.name}
              </span>

              {/* PRICE */}
              <div className="text-right text-sm text-[#d8c7c7] leading-snug">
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