import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import car1 from "../assets/cars/car1.jpg";
import car2 from "../assets/cars/car2.jpg";
import car3 from "../assets/cars/car3.jpg";

const cars = [
  {
    id: 1,
    name: "BMW M4 Competition",
    price: "₹95,00,000",
    year: 2022,
    km: "12,000 km",
    fuel: "Petrol",
    image: car1,
  },
  {
    id: 2,
    name: "Audi RS5",
    price: "₹1,10,00,000",
    year: 2021,
    km: "18,000 km",
    fuel: "Petrol",
    image: car2,
  },
  {
    id: 3,
    name: "Mercedes AMG C63",
    price: "₹1,05,00,000",
    year: 2020,
    km: "22,000 km",
    fuel: "Petrol",
    image: car3,
  },
];

export default function Dealership() {
  return (
    <section className="bg-black text-white">

      {/* ================= DEALERSHIP HERO ================= */}
      <section className="py-28 text-center">
        <h1 className="text-gold text-4xl tracking-[0.35em] mb-4 glow">
          LUXURY DEALERSHIP
        </h1>
        <p className="text-gray-400 max-w-3xl mx-auto">
          Experience premium vehicles, transparent pricing, and world-class ownership services.
        </p>
      </section>

      {/* ================= CAR SHOWROOM ================= */}
      <section className="px-6 pb-28">
        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {cars.map((car) => (
            <motion.div
              key={car.id}
              whileHover={{
                y: -12,
                boxShadow: "0 0 35px rgba(212,175,55,0.35)",
              }}
              className="border border-neutral-800 bg-neutral-950"
            >
              <img
                src={car.image}
                alt={car.name}
                className="w-full h-52 object-cover"
              />

              <div className="p-6">
                <h3 className="text-gold tracking-wide mb-1">{car.name}</h3>
                <p className="text-gray-400 text-sm">
                  {car.year} · {car.km} · {car.fuel}
                </p>

                <p className="mt-3 text-white font-semibold">{car.price}</p>

                <Link
                  to="/enquiry"
                  className="block mt-4 w-full border border-gold text-gold py-2 text-center hover:bg-gold hover:text-black transition"
                >
                  Enquire
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= DIGITAL SHOWROOM ================= */}
      <section className="py-28 bg-neutral-950 text-center px-6">
        <h2 className="text-gold tracking-[0.3em] text-2xl mb-16">
          DIGITAL SHOWROOM EXPERIENCE
        </h2>

        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            "360° Interactive Car Views",
            "Instant Model Comparison",
            "Live EMI & Mileage Calculator",
            "QR Code → Full Specs & Service History",
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="border border-neutral-800 p-6"
            >
              <p className="text-gray-300">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CERTIFIED PRE-OWNED ================= */}
      <section className="py-28 text-center px-6">
        <h2 className="text-gold tracking-[0.3em] text-2xl mb-16">
          CERTIFIED PRE-OWNED PROGRAM
        </h2>

        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            "150+ Point Quality Inspection",
            "Verified Service History",
            "6 Months / 1 Year Warranty Options",
            "Buyback Guarantee",
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{
                boxShadow: "0 0 25px rgba(212,175,55,0.4)",
              }}
              className="border border-neutral-800 p-6"
            >
              <p className="text-gray-300">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= FINANCE & INSURANCE ================= */}
      <section className="py-28 bg-neutral-950 text-center px-6">
        <h2 className="text-gold tracking-[0.3em] text-2xl mb-16">
          FINANCE & INSURANCE DESK
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            "Instant Loan Approval",
            "Smart EMI Calculator",
            "Insurance Comparison (Basic vs Premium)",
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="border border-neutral-800 p-6"
            >
              <p className="text-gray-300">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= TEST DRIVE ================= */}
      <section className="py-28 text-center px-6">
        <h2 className="text-gold tracking-[0.3em] text-2xl mb-16">
          TEST DRIVE ON DEMAND
        </h2>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            "Online Test Drive Booking",
            "Home Test Drive Service",
            "Night Test Drive for Premium Buyers",
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="border border-neutral-800 p-6"
            >
              <p className="text-gray-300">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ================= CUSTOMER LOUNGE ================= */}
      <section className="py-28 bg-neutral-950 text-center px-6">
        <h2 className="text-gold tracking-[0.3em] text-2xl mb-16">
          CUSTOMER LOUNGE
        </h2>

        <div className="grid md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {[
            "Premium Coffee Bar ☕",
            "Free High-Speed Wi-Fi",
            "Work Desk & Charging Ports",
            "Live Vehicle Service Status Screen",
          ].map((item, i) => (
            <motion.div
              key={i}
              whileHover={{
                boxShadow: "0 0 30px rgba(212,175,55,0.45)",
              }}
              className="border border-neutral-800 p-6"
            >
              <p className="text-gray-300">{item}</p>
            </motion.div>
          ))}
        </div>
      </section>

    </section>
  );
}
