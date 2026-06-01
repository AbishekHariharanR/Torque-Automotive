import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";

const strength = (pwd) => {
  if (pwd.length > 10) return "Strong";
  if (pwd.length > 5) return "Medium";
  return "Weak";
};

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleLogin = () => {
    setLoading(true);
    setStatus("");

    setTimeout(() => {
      setLoading(false);
      setStatus("success"); // simulate login
    }, 2000);
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">

      {/* VIDEO BACKGROUND */}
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
          LOGIN
        </h2>

        {/* EMAIL */}
        <input
          type="email"
          placeholder="EMAIL"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full mb-4 bg-black border border-neutral-700 p-3 
                     focus:border-gold outline-none"
        />

        {/* PASSWORD */}
        <div className="relative mb-2">
          <input
            type={show ? "text" : "password"}
            placeholder="PASSWORD"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-black border border-neutral-700 p-3 
                       focus:border-gold outline-none"
          />
          <button
            type="button"
            onClick={() => setShow(!show)}
            className="absolute right-3 top-3 text-gray-400"
          >
            {show ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        </div>

        {/* PASSWORD STRENGTH */}
        {password && (
          <p className={`text-sm mb-4 ${
            strength(password) === "Strong" ? "text-green-400" :
            strength(password) === "Medium" ? "text-yellow-400" :
            "text-red-400"
          }`}>
            Strength: {strength(password)}
          </p>
        )}

        {/* BUTTON */}
        <motion.button
          whileHover={{ scale: 1.04, boxShadow: "0 0 25px rgba(212,175,55,0.6)" }}
          whileTap={{ scale: 0.96 }}
          onClick={handleLogin}
          disabled={loading}
          className="w-full border border-gold py-3 text-gold
                     hover:bg-gold hover:text-black transition"
        >
          {loading ? "Authenticating..." : "Login"}
        </motion.button>

        {/* STATUS */}
        <AnimatePresence>
          {status && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-green-400 text-center mt-4"
            >
              Login successful ✔
            </motion.p>
          )}
        </AnimatePresence>

        <p className="text-gray-400 text-sm text-center mt-6">
          No account?{" "}
          <Link to="/register" className="text-gold hover:underline">
            Register
          </Link>
        </p>
      </motion.div>
    </section>
  );
}
