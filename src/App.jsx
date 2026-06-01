import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";

import Navbar from "./components/Navbar";
import FloatingEnquiry from "./components/FloatingEnquiry";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dealership from "./pages/Dealership";
import Gallery from "./pages/Gallery";
import Enquiry from "./pages/Enquiry";
import SellCar from "./pages/SellCar";
import ServiceDetails from "./pages/ServiceDetails";
import CostEstimator from "./pages/CostEstimator";


function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait" initial={false}>
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dealership" element={<Dealership />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/enquiry" element={<Enquiry />} />
        <Route path="/sell-car" element={<SellCar />} />
        <Route path="/estimator" element={<CostEstimator />} />


        {/* SERVICES */}
        <Route path="/services/:slug" element={<ServiceDetails />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <FloatingEnquiry />
      <AnimatedRoutes />
    </BrowserRouter>
  );
}
