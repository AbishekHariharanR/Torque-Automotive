import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function FloatingEnquiry() {
  const [visible, setVisible] = useState(true);
  let lastScrollY = window.scrollY;

  useEffect(() => {
    const onScroll = () => {
      if (window.scrollY > lastScrollY) {
        setVisible(false); // hide on scroll down
      } else {
        setVisible(true); // show on scroll up
      }
      lastScrollY = window.scrollY;
    };

    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{
        opacity: visible ? 1 : 0,
        scale: visible ? 1 : 0.8,
        y: visible ? 0 : 20,
      }}
      transition={{ duration: 0.4 }}
      className="fixed bottom-6 right-6 z-50 flex flex-col gap-4 items-end"
    >
      {/* TOOLTIP */}
      <span className="text-xs text-gold tracking-widest opacity-80">
        ENQUIRE NOW
      </span>

      {/* ENQUIRY BUTTON */}
      <motion.div
        animate={{
          boxShadow: [
            "0 0 20px rgba(212,175,55,0.4)",
            "0 0 40px rgba(212,175,55,0.9)",
            "0 0 20px rgba(212,175,55,0.4)",
          ],
        }}
        transition={{
          duration: 2.8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={{
          scale: 1.15,
        }}
        whileTap={{ scale: 0.95 }}
        className="rounded-full"
      >
        <Link
          to="/enquiry"
          className="block bg-gold text-black px-7 py-3 rounded-full
                     font-semibold tracking-wide"
        >
          Enquire
        </Link>
      </motion.div>

      {/* WHATSAPP BUTTON */}
      <motion.a
        href="https://wa.me/919629244466?text=Hello%20TORQE%20Automotive,%20I%20am%20interested%20in%20your%20services.%20Please%20contact%20me."
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        className="bg-green-500 text-white px-5 py-3 rounded-full
                   shadow-lg hover:shadow-green-400/50 transition"
      >
        WhatsApp
      </motion.a>
    </motion.div>
  );
}
