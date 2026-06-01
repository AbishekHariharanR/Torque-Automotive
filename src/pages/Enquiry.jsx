import { useState } from "react";
import emailjs from "@emailjs/browser";
import { motion } from "framer-motion";

export default function Enquiry() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const form = e.target;

    emailjs
      .sendForm(
        "service_apnbw3p",
        "template_4x5vbog",
        form,
        "H7vdYEL3xiInntP7l"
      )
      .then(
        () => {
          setSuccess("Enquiry sent successfully! Check your email.");
          form.reset();
          setLoading(false);
        },
        (error) => {
          console.error(error);
          setSuccess("Something went wrong. Try again.");
          setLoading(false);
        }
      );
  };

  return (
    <section className="min-h-screen bg-black text-white flex items-center justify-center px-6">
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-lg border border-neutral-800 p-10 bg-neutral-950"
      >
        <h2 className="text-gold text-2xl tracking-widest mb-8 text-center">
          ENQUIRE NOW
        </h2>

        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className="w-full mb-4 p-3 bg-black border border-neutral-700 text-white"
        />

        <input
          type="email"
          name="email"
          placeholder="Your Email"
          required
          className="w-full mb-4 p-3 bg-black border border-neutral-700 text-white"
        />

        <input
          type="tel"
          name="phone"
          placeholder="Phone Number"
          className="w-full mb-4 p-3 bg-black border border-neutral-700 text-white"
        />

        <select
          name="service"
          className="w-full mb-4 p-3 bg-black border border-neutral-700 text-white"
        >
          <option>Performance Tuning</option>
          <option>PPF</option>
          <option>Ceramic Coating</option>
          <option>Exterior Customization</option>
          <option>Interior Luxury</option>
          <option>Sell My Car</option>
          <option>Buy Car</option>
        </select>

        <textarea
          name="message"
          rows="4"
          placeholder="Your Message"
          className="w-full mb-6 p-3 bg-black border border-neutral-700 text-white"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full border border-gold text-gold py-3 hover:bg-gold hover:text-black transition"
        >
          {loading ? "Sending..." : "Submit Enquiry"}
        </button>

        {success && (
          <p className="mt-4 text-center text-sm text-green-400">
            {success}
          </p>
        )}
      </motion.form>
    </section>
  );
}
