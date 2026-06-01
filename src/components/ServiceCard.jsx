import { motion } from "framer-motion";

export default function ServiceCard({ title, desc }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-black/60 border border-gold/30 p-6 rounded-xl text-center"
    >
      <h3 className="text-gold text-xl mb-2">{title}</h3>
      <p className="text-gray-300 text-sm">{desc}</p>
    </motion.div>
  );
}
