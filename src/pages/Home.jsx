import { motion } from "framer-motion";
import goldCar from "../assets/cars/gold-car.png";
import { Link } from "react-router-dom";
import { fadeUp } from "../utils/scrollAnimation";
import { useTranslation } from "react-i18next";


export default function Home() {
  const { t } = useTranslation();
  return (
    <section className="bg-black text-white">

      {/* ================= HERO ================= */}
      {/* ================= HERO ================= */}
<div className="relative min-h-screen flex items-center justify-center text-center overflow-hidden">

  {/* VIDEO BACKGROUND */}
  <video
    autoPlay
    muted
    loop
    playsInline
    className="absolute w-full h-full object-cover"
  >
    <source src="/videos/torqe-hero.mp4" type="video/mp4" />
  </video>

  {/* DARK OVERLAY */}
  <div className="absolute inset-0 bg-black/70"></div>

  {/* HERO CONTENT */}
  <div className="relative z-10 flex flex-col items-center px-6">
    <motion.img
      src={goldCar}
      alt="TORQE Golden Car"
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1.2 }}
      className="w-[300px] sm:w-[380px] md:w-[440px]"
    />

    <motion.h1
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 0.3 }}
      className="text-gold text-4xl sm:text-5xl md:text-6xl 
                 tracking-[0.25em] leading-none -mt-6 glow"
    >
      {t("TORQE AUTOMOTIVE")}
    </motion.h1>

    <p className="mt-3 text-gray-300 tracking-widest text-sm">
      {t("PRECISION · POWER · REFINEMENT")}
    </p>
  
  </div>
</div>
      {/* ================= ABOUT ================= */}
      <section className="py-28 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-gold tracking-[0.3em] text-2xl mb-6">
          {t("home.aboutTitle")}
        </h2>
        <p className="text-gray-400 leading-relaxed max-w-4xl mx-auto">
          {t("home.aboutDesc")}
        </p>
      </section>

      {/* ================= MODIFICATIONS ================= */}
      <section className="py-28 px-6 bg-neutral-950">
        <h2 className="text-center text-gold tracking-[0.3em] text-2xl mb-16">
          {t("home.modificationsTitle")}
        </h2>
      

        

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {[
            {
              title: t("services.performance"),
              desc: "ECU remap, exhaust, intake & turbo upgrades",
              slug: "performance-tuning",
            },
            
            {
              title: t("services.exterior"),
              desc: "Body kits, wraps & paint enhancement",
              slug: "exterior-customization",
            },
            {
              title: t("services.interior"),
              desc: "Leather, ambient lighting & infotainment",
              slug: "interior-customization",
            },
            {
              title: t("services.suspension"),
              desc: "Coilovers, brakes & chassis tuning",
              slug: "suspension-handling",
            },
            {
              title: t("services.detailing"),
              desc: "Complete rebuilds & show car finish",
              slug: "detailing-restoration",
            },
            {
              title: t("services.dealership"),
              desc: "Buy & sell premium & modified vehicles",
              slug: "dealership-services",
            },
          ].map((item, i) => (
            <Link key={i} to={`/services/${item.slug}`}>
              <motion.div
                whileHover={{
                  scale: 1.05,
                  boxShadow: "0 0 35px rgba(212,175,55,0.35)",
                }}
                transition={{ type: "spring", stiffness: 200 }}
                className="border border-neutral-800 p-8 bg-black cursor-pointer 
                           hover:border-gold"
              >
                <h3 className="text-gold mb-3">{item.title}</h3>
                <p className="text-gray-400 text-sm">{item.desc}</p>
              </motion.div>

              
            </Link>
          ))}
        </div>
      </section>

      {/* ================= PROTECTION & CARE ================= */}
      <section className="py-28 px-6 max-w-6xl mx-auto text-center">
        <h2 className="text-gold tracking-[0.3em] text-2xl mb-16">
          {t("home.protectionTitle")}
        </h2>

        <div className="grid md:grid-cols-4 gap-8">
          {[
            { name: t("services.ppf"), slug: "ppf" },
            { name: t("services.ceramic"), slug: "ceramic-coating" },
            { name: t("services.wash"), slug: "premium-car-wash" },
            { name: "Interior Deep Cleaning", slug: "interior-cleaning" },
            { name: "Scratch Removal", slug: "scratch-removal" },
            { name: "Glass Protection", slug: "glass-protection" },
            { name: "Wheel & Tyre Care", slug: "wheel-tyre-care" },
            { name: "Engine Bay Detailing", slug: "engine-bay-detailing" },
          ].map((service, i) => (
            <Link key={i} to={`/services/${service.slug}`}>
              <motion.div
                whileHover={{
                  scale: 1.08,
                  boxShadow: "0 0 25px rgba(212,175,55,0.25)",
                }}
                transition={{ duration: 0.3 }}
                className="border border-neutral-800 p-6 cursor-pointer 
                           hover:border-gold"
              >
                <p className="text-gray-300">{service.name}</p>
              </motion.div>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= SELL YOUR CAR ================= */}
      <section className="py-28 px-6 bg-neutral-950 text-center">
        <h2 className="text-gold tracking-[0.3em] text-2xl mb-6">
          {t("home.sellTitle")}
        </h2>

        <p className="text-gray-400 max-w-3xl mx-auto mb-10">
          Want to sell your car? We offer transparent valuation, quick process,
          and premium buyers. Modified, luxury, or stock — we handle it all.
        </p>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto text-sm">
          {[
            "Enter vehicle details & kilometers driven",
            "Mention issues or modifications",
            "Set your expected selling price",
            "Inspection by TORQE experts",
            "Premium buyer network",
            "Secure transaction handling",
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

        <Link
          to="/sell-car"
          className="inline-block mt-12 border border-gold text-gold px-10 py-3 
                     hover:bg-gold hover:text-black transition"
        >
          {t("buttons.sellCar")}
        </Link>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-24 text-center">
        <h2 className="text-gold tracking-[0.25em] text-2xl mb-6">
          {t("home.ctaTitle")}
        </h2>

        <div className="flex justify-center gap-6">
          <Link
            to="/dealership"
            className="border border-gold text-gold px-8 py-3 
                       hover:bg-gold hover:text-black transition"
          >
            Visit Dealership
          </Link>
          <Link
            to="/enquiry"
            className="border border-gold text-gold px-8 py-3 
                       hover:bg-gold hover:text-black transition"
          >
            {t("buttons.enquire")}
          </Link>
        </div>
      </section>

    </section>
  
  );
}