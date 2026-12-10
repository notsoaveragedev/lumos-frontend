import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import Sidebar from "../components/Sidebar";
import Navbar from "../components/Navbar";
import OnboardingModal from "../components/OnboardingModal";
import { CartProvider } from "../context/CartContext";

const ONBOARDED_KEY = "lumos.onboarded";

const MainLayout = () => {
  const [showOnboarding, setShowOnboarding] = useState(
    () => localStorage.getItem(ONBOARDED_KEY) !== "true",
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isNoPadding = [
    "/inbox",
    "/community",
    "/settings",
    "/checkout",
    "/courses/",
    "/lesson/watch",
  ].some((path) => location.pathname.includes(path));

  const handleOnboardingSave = () => {
    localStorage.setItem(ONBOARDED_KEY, "true");
    setShowOnboarding(false);
  };

  return (
    <CartProvider>
      <div className="flex h-screen bg-bg-grey">
        <Sidebar className="hidden lg:flex" />

        {/* Mobile drawer */}
        <AnimatePresence>
          {menuOpen && (
            <div key="drawer" className="fixed inset-0 z-50 lg:hidden">
              <motion.div
                className="absolute inset-0 bg-black-primary/30 backdrop-blur-[2px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setMenuOpen(false)}
              />
              <motion.div
                className="absolute inset-y-0 left-0 shadow-2xl"
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "spring", bounce: 0, duration: 0.4 }}
              >
                <Sidebar onNavigate={() => setMenuOpen(false)} />
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
          <Navbar onMenuClick={() => setMenuOpen(true)} />

          <main
            className={`flex-1 overflow-y-auto ${isNoPadding ? "" : "p-4 sm:p-6"}`}
          >
            <Outlet />
          </main>
        </div>

        <OnboardingModal open={showOnboarding} onSave={handleOnboardingSave} />
      </div>
    </CartProvider>
  );
};

export default MainLayout;
