import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);

  const strength = form.password.length > 10 ? "Strong" :
                   form.password.length > 5 ? "Medium" : "Weak";

  const submit = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDone(true);
    }, 2000);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      <video autoPlay muted loop playsInline
        className="absolute w-full h-full object-cover">
        <source src="/videos/torqe-hero.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/80"></div>

      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-md bg-black/70 
                   border border-neutral-800 p-10 text-white
                   backdrop-blur-xl"
      >
        <h2 className="text-gold text-3xl tracking-[0.3em] text-center mb-8 glow">
          REGISTER
        </h2>

        <input
          placeholder="FULL NAME"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          className="w-full mb-4 bg-black border border-neutral-700 p-3"
        />

        <input
          placeholder="EMAIL"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
          className="w-full mb-4 bg-black border border-neutral-700 p-3"
        />

        <div className="relative mb-2">
          <input
            type={show ? "text" : "password"}
            placeholder="PASSWORD"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            className="w-full bg-black border border-neutral-700 p-3"
          />
          <button
            onClick={() => setShow(!show)}
            className="absolute right-3 top-3 text-gray-400"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {form.password && (
          <p className={`text-sm mb-4 ${
            strength === "Strong" ? "text-green-400" :
            strength === "Medium" ? "text-yellow-400" : "text-red-400"
          }`}>
            Strength: {strength}
          </p>
        )}

        <motion.button
          onClick={submit}
          whileHover={{ scale: 1.04 }}
          disabled={loading}
          className="w-full border border-gold py-3 text-gold hover:bg-gold hover:text-black"
        >
          {loading ? "Creating Account..." : "Register"}
        </motion.button>

        <AnimatePresence>
          {done && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-green-400 text-center mt-4"
            >
              Account created successfully ✔
            </motion.p>
          )}
        </AnimatePresence>

        <p className="text-gray-400 text-sm text-center mt-6">
          Already have an account?{" "}
          <Link to="/login" className="text-gold hover:underline">
            Login
          </Link>
        </p>
      </motion.div>
    </section>
  );
}
