import { motion } from "framer-motion";
import { useState } from "react";

export default function FloatingBooking() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-6 bg-black text-gold border border-gold
                   px-5 py-3 rounded-full z-50"
      >
        Book Service
      </motion.button>

      {open && (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-neutral-950 border border-gold p-6 max-w-sm w-full"
          >
            <h3 className="text-gold mb-4 tracking-widest">BOOK APPOINTMENT</h3>

            <input type="date" className="w-full mb-3 bg-black border p-2" />
            <select className="w-full mb-4 bg-black border p-2">
              <option>PPF</option>
              <option>Ceramic</option>
              <option>Performance</option>
              <option>Detailing</option>
            </select>

            <button
              onClick={() => setOpen(false)}
              className="w-full border border-gold py-2 hover:bg-gold hover:text-black"
            >
              Confirm
            </button>
          </motion.div>
        </div>
      )}
    </>
  );
}
