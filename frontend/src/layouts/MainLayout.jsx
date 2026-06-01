import { Outlet, useLocation } from "react-router-dom";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

export default function MainLayout() {
  const location = useLocation();

  return (
    <div className="min-h-screen bg-calm-radial text-navy-900">
      <Navbar />
      <AnimatePresence mode="wait">
        <motion.div key={location.pathname} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -4 }} transition={{ duration: 0.18 }}>
          <Outlet />
        </motion.div>
      </AnimatePresence>
      <Footer />
      <Link className="fixed bottom-4 left-4 right-4 z-40 rounded-soft bg-emeraldwarm-600 px-5 py-3 text-center font-bold text-white shadow-lift md:hidden" to="/donate">
        Donate Now
      </Link>
    </div>
  );
}
