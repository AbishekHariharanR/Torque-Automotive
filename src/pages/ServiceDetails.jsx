import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { fadeUp } from "../utils/scrollAnimation";

import "swiper/css";
import "swiper/css/effect-fade";

const services = {
  "performance-tuning": {
    title: "Performance Tuning",
    desc: "We enhance your vehicle’s power, throttle response, and drivability safely.",
    process: [
      "Vehicle diagnostics",
      "ECU remap / tuning",
      "Performance testing",
      "Final calibration",
    ],
    options: ["Stage 1", "Stage 2", "Custom Builds"],
    price: "₹40,000 onwards",
    images: [
      "/images/services/performance1.jpg",
      "/images/services/performance2.jpg",
      "/images/services/performance3.jpg",
    ],
  },

  "exterior-customization": {
    title: "Exterior Customization",
    desc: "Transform your car’s presence with premium exterior upgrades.",
    process: [
      "Design consultation",
      "Body kit & wrap selection",
      "Paint enhancement",
      "Final detailing",
    ],
    options: ["Body Kits", "Wraps", "Paint Enhancement"],
    price: "₹25,000 onwards",
    images: [
      "/images/services/exterior1.jpg",
      "/images/services/exterior2.jpg",
    ],
  },

  "interior-customization": {
    title: "Interior Luxury",
    desc: "Luxury interiors tailored to comfort, elegance, and technology.",
    process: [
      "Interior inspection",
      "Material selection",
      "Custom fabrication",
      "Final installation",
    ],
    options: ["Leather Upholstery", "Ambient Lighting", "Infotainment"],
    price: "₹30,000 onwards",
    images: [
      "/images/services/interior1.jpg",
      "/images/services/interior2.jpg",
    ],
  },

  "suspension-handling": {
    title: "Suspension & Handling",
    desc: "Sharper control, improved ride quality, and performance handling.",
    process: [
      "Suspension analysis",
      "Component upgrade",
      "Alignment & tuning",
      "Road testing",
    ],
    options: ["Coilovers", "Performance Brakes", "Chassis Tuning"],
    price: "₹35,000 onwards",
    images: [
      "/images/services/suspension1.jpg",
      "/images/services/suspension2.jpg",
    ],
  },

  "detailing-restoration": {
    title: "Detailing & Restoration",
    desc: "Showroom-level detailing and full vehicle restoration.",
    process: [
      "Deep inspection",
      "Paint correction",
      "Interior restoration",
      "Protection coating",
    ],
    options: ["Full Detailing", "Classic Restoration", "Ceramic Coating"],
    price: "₹15,000 onwards",
    images: [
      "/images/services/detailing1.jpg",
      "/images/services/detailing2.jpg",
    ],
  },

  ppf: {
    title: "Paint Protection Film (PPF)",
    desc: "Protect your vehicle’s paint from scratches, chips, and UV damage.",
    process: [
      "Paint inspection",
      "Surface prep",
      "PPF installation",
      "Curing & inspection",
    ],
    options: ["Gloss PPF", "Matte PPF", "Self-Healing PPF"],
    price: "₹60,000 onwards",
    images: [
      "/images/services/ppf1.jpg",
      "/images/services/ppf2.jpg",
      "/images/services/ppf3.jpg",
    ],
  },

    "dealership-services": {
    title: "Luxury Dealership",
    desc: "Buy & sell luxury, exotic and modified vehicles with complete transparency.",
    process: [
      "Vehicle inspection & verification",
      "Market valuation",
      "Buyer screening",
      "Secure documentation & delivery",
    ],
    options: [
      "Buy Luxury Cars",
      "Sell Your Car",
      "Verified Modified Vehicles",
    ],
    price: "Market based pricing",
    images: [
      "/images/services/dealership1.jpg",
      "/images/services/dealership2.jpg",
    ],
  },

  "ceramic-coating": {
    title: "Ceramic Coating",
    desc: "Long-lasting gloss, protection, and hydrophobic coating.",
    process: [
      "Paint correction",
      "Surface preparation",
      "Ceramic application",
      "Curing process",
    ],
    options: ["1 Year", "3 Year", "5 Year Coating"],
    price: "₹25,000 onwards",
    images: [
      "/images/services/ceramic1.jpg",
      "/images/services/ceramic2.jpg",
    ],
  },

  "premium-car-wash": {
    title: "Premium Car Wash",
    desc: "Safe, scratch-free washing using premium products.",
    process: [
      "Foam wash",
      "Hand wash",
      "Drying & inspection",
      "Final touch-up",
    ],
    options: ["Exterior Wash", "Interior Cleaning", "Complete Wash"],
    price: "₹1,500 onwards",
    images: [
      "/images/services/wash1.jpg",
      "/images/services/wash2.jpg",
    ],
  },

  "interior-cleaning": {
    title: "Interior Deep Cleaning",
    desc: "Deep sanitization and interior rejuvenation.",
    process: [
      "Vacuuming",
      "Seat & carpet cleaning",
      "Dashboard detailing",
      "Sanitization",
    ],
    options: ["Fabric", "Leather", "Full Interior"],
    price: "₹3,000 onwards",
    images: [
      "/images/services/interiorclean1.jpg",
      "/images/services/interiorclean2.jpg",
    ],
  },

  "scratch-removal": {
    title: "Scratch Removal",
    desc: "Restore paint finish and remove swirl marks.",
    process: [
      "Inspection",
      "Paint correction",
      "Polishing",
      "Protection coat",
    ],
    options: ["Minor Scratches", "Deep Scratches"],
    price: "₹5,000 onwards",
    images: [
      "/images/services/scratch1.jpg",
      "/images/services/scratch2.jpg",
    ],
  },

  "glass-protection": {
    title: "Glass Protection",
    desc: "Improve visibility and protect glass surfaces.",
    process: [
      "Glass cleaning",
      "Coating application",
      "Curing",
    ],
    options: ["Windshield", "All Glass"],
    price: "₹4,000 onwards",
    images: [
      "/images/services/glass1.jpg",
      "/images/services/glass2.jpg",
    ],
  },

  "wheel-tyre-care": {
    title: "Wheel & Tyre Care",
    desc: "Restore wheels and protect tyres.",
    process: [
      "Wheel cleaning",
      "Tyre dressing",
      "Protection coating",
    ],
    options: ["Alloy Care", "Tyre Shine"],
    price: "₹3,500 onwards",
    images: [
      "/images/services/wheel1.jpg",
      "/images/services/wheel2.jpg",
    ],
  },

  "engine-bay-detailing": {
    title: "Engine Bay Detailing",
    desc: "Clean and protect engine components safely.",
    process: [
      "Cover sensitive parts",
      "Degreasing",
      "Dry cleaning",
      "Final inspection",
    ],
    options: ["Standard", "Premium"],
    price: "₹4,500 onwards",
    images: [
      "/images/services/engine1.jpg",
      "/images/services/engine2.jpg",
    ],
  },

};

export default function ServiceDetails() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const service = services[slug];

  if (!service) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black text-center text-white">
        <h1 className="text-gold text-3xl mb-6 glow">Service Not Found</h1>
        <button
          onClick={() => navigate(-1)}
          className="border border-gold text-gold px-6 py-2 hover:bg-gold hover:text-black transition"
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-black text-white"
    >
      {/* HERO SLIDER */}
      <Swiper
        modules={[Autoplay, EffectFade]}
        autoplay={{ delay: 3200 }}
        effect="fade"
        loop
        className="h-[60vh]"
      >
        {service.images.map((img, i) => (
          <SwiperSlide key={i}>
            <div className="relative h-full">
              <img
                src={img}
                className="w-full h-full object-cover"
                alt=""
              />
              <div className="absolute inset-0 bg-black/60" />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* CONTENT */}
      <div className="px-6 py-28 flex justify-center">
        <div className="max-w-5xl w-full text-center">

          {/* BACK */}
          <button
            onClick={() => navigate(-1)}
            className="mb-12 border border-gold text-gold px-6 py-2 hover:bg-gold hover:text-black transition"
          >
            ← Back
          </button>

          {/* TITLE */}
          <motion.h1
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-gold text-4xl md:text-5xl tracking-[0.35em] mb-6 glow"
          >
            {service.title.toUpperCase()}
          </motion.h1>

          <p className="text-gray-400 max-w-3xl mx-auto mb-20">
            {service.desc}
          </p>

          {/* PROCESS */}
          <h2 className="text-gold tracking-widest mb-8">OUR PROCESS</h2>
          <div className="grid md:grid-cols-4 gap-8 mb-20">
            {service.process.map((step, i) => (
              <motion.div
                key={i}
                whileHover={{
                  scale: 1.08,
                  boxShadow: "0 0 35px rgba(212,175,55,0.5)",
                }}
                className="border border-neutral-800 p-8 hover:border-gold transition"
              >
                <p className="text-gold text-xl mb-3">0{i + 1}</p>
                <p className="text-gray-300">{step}</p>
              </motion.div>
            ))}
          </div>

          {/* OPTIONS */}
          <h2 className="text-gold tracking-widest mb-8">
            AVAILABLE OPTIONS
          </h2>
          <div className="flex flex-wrap justify-center gap-5 mb-20">
            {service.options.map((opt, i) => (
              <motion.span
                key={i}
                whileHover={{
                  scale: 1.12,
                  textShadow: "0 0 15px rgba(212,175,55,1)",
                }}
                className="border border-gold px-6 py-2 text-gold cursor-pointer"
              >
                {opt}
              </motion.span>
            ))}
          </div>

          {/* PRICE */}
          <h2 className="text-gold tracking-widest mb-3">PRICING</h2>
          <p className="text-white mb-14">{service.price}</p>

          <button
            onClick={() => navigate("/enquiry")}
            className="border border-gold text-gold px-12 py-3 hover:bg-gold hover:text-black transition"
          >
            Enquire Now
          </button>

        </div>
      </div>
    </motion.section>
  );
}