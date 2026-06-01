import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";

export default function SellCar() {
  const [data, setData] = useState({
    name: "",
    phone: "",
    car: "",
    km: "",
    issues: "",
    price: "",

    // 🔹 NEW (optional, non-breaking)
    year: "",
    fuel: "",
    transmission: "",
    location: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!data.name || !data.phone || !data.car || !data.price) {
      setStatus("Please fill all required fields.");
      return;
    }

    try {
      setLoading(true);
      setStatus("");

      // 🔹 EXISTING EMAIL (ADMIN)
      await emailjs.send(
        "YOUR_SERVICE_ID",
        "YOUR_TEMPLATE_ID",
        data,
        "YOUR_PUBLIC_KEY"
      );

      /*
      // 🔹 OPTIONAL AUTO-REPLY (ENABLE LATER)
      await emailjs.send(
        "YOUR_SERVICE_ID",
        "USER_REPLY_TEMPLATE_ID",
        {
          name: data.name,
          email: data.email,
        },
        "YOUR_PUBLIC_KEY"
      );
      */

      setStatus("✅ Request sent successfully! Our team will contact you.");
      setData({
        name: "",
        phone: "",
        car: "",
        km: "",
        issues: "",
        price: "",
        year: "",
        fuel: "",
        transmission: "",
        location: "",
      });
    } catch (error) {
      setStatus("❌ Failed to send. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen bg-black text-white flex justify-center items-center px-6">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-2xl w-full border border-neutral-800 p-8 bg-neutral-950 hover:border-gold transition"
      >
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-gold text-2xl tracking-widest mb-8 text-center glow"
        >
          SELL YOUR CAR
        </motion.h2>

        {/* BASIC DETAILS (EXISTING) */}
        {["name", "phone", "car", "km", "price"].map((f) => (
          <motion.input
            key={f}
            whileFocus={{
              boxShadow: "0 0 12px rgba(212,175,55,0.6)",
            }}
            placeholder={f.toUpperCase()}
            value={data[f]}
            required={f !== "km"}
            className="w-full mb-4 bg-black border border-neutral-700 p-3 outline-none focus:border-gold transition"
            onChange={(e) => setData({ ...data, [f]: e.target.value })}
          />
        ))}

        {/* 🔹 NEW VEHICLE DETAILS (OPTIONAL) */}
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <input
            placeholder="YEAR"
            value={data.year}
            className="bg-black border border-neutral-700 p-3"
            onChange={(e) => setData({ ...data, year: e.target.value })}
          />
          <input
            placeholder="LOCATION"
            value={data.location}
            className="bg-black border border-neutral-700 p-3"
            onChange={(e) => setData({ ...data, location: e.target.value })}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <select
            value={data.fuel}
            className="bg-black border border-neutral-700 p-3"
            onChange={(e) => setData({ ...data, fuel: e.target.value })}
          >
            <option value="">FUEL TYPE</option>
            <option>Petrol</option>
            <option>Diesel</option>
            <option>Electric</option>
            <option>Hybrid</option>
          </select>

          <select
            value={data.transmission}
            className="bg-black border border-neutral-700 p-3"
            onChange={(e) =>
              setData({ ...data, transmission: e.target.value })
            }
          >
            <option value="">TRANSMISSION</option>
            <option>Manual</option>
            <option>Automatic</option>
          </select>
        </div>

        {/* ISSUES */}
        <motion.textarea
          whileFocus={{
            boxShadow: "0 0 12px rgba(212,175,55,0.6)",
          }}
          placeholder="Issues / Modifications"
          value={data.issues}
          className="w-full mb-6 bg-black border border-neutral-700 p-3 outline-none focus:border-gold transition"
          onChange={(e) => setData({ ...data, issues: e.target.value })}
        />

        {/* SUBMIT */}
        <motion.button
          whileHover={{
            scale: 1.03,
            boxShadow: "0 0 25px rgba(212,175,55,0.7)",
          }}
          whileTap={{ scale: 0.97 }}
          disabled={loading}
          className="w-full border border-gold py-3 text-gold hover:bg-gold hover:text-black transition disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit"}
        </motion.button>

        {status && (
          <p className="mt-4 text-center text-sm text-gray-300">
            {status}
          </p>
        )}
      </motion.form>
    </section>
  );
}
