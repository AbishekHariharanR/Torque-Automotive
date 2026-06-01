import { useState } from "react";
import { motion } from "framer-motion";

const mods = [
  { name: "ECU Remap", price: 40000 },
  { name: "PPF Full Body", price: 60000 },
  { name: "Ceramic Coating", price: 25000 },
  { name: "Sports Exhaust", price: 45000 },
  { name: "Air Intake Upgrade", price: 20000 },
];

export default function CostEstimator() {
  const [selected, setSelected] = useState([]);

  const toggle = (item) => {
    setSelected((prev) =>
      prev.includes(item)
        ? prev.filter((i) => i !== item)
        : [...prev, item]
    );
  };

  const total = selected.reduce((sum, i) => sum + i.price, 0);

  return (
    <section className="min-h-screen bg-black text-white px-6 py-28 flex justify-center">
      <div className="max-w-3xl w-full text-center">
        <h2 className="text-gold text-3xl tracking-widest mb-10 glow">
          MODIFICATION COST ESTIMATOR
        </h2>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {mods.map((m, i) => (
            <motion.div
              key={i}
              onClick={() => toggle(m)}
              whileHover={{ scale: 1.05 }}
              className={`border p-6 cursor-pointer transition
                ${
                  selected.includes(m)
                    ? "border-gold bg-neutral-900"
                    : "border-neutral-800"
                }`}
            >
              <p className="text-gold">{m.name}</p>
              <p className="text-gray-400">₹{m.price}</p>
            </motion.div>
          ))}
        </div>

        <p className="text-xl mb-6">
          Estimated Total:{" "}
          <span className="text-gold">₹{total.toLocaleString()}</span>
        </p>

        <button className="border border-gold text-gold px-10 py-3 hover:bg-gold hover:text-black transition">
          Enquire With Estimate
        </button>
      </div>
    </section>
  );
}
