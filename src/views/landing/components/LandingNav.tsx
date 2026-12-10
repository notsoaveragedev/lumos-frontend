import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import Logo from "../../../components/Logo";

const LandingNav = () => {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 12));

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,backdrop-filter] duration-200 border-b ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-lightborder"
          : "bg-transparent border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link to="/" aria-label="Lumos home">
          <Logo iconSize={26} />
        </Link>
        <div className="hidden items-center gap-1 md:flex">
          {[
            { label: "Features", href: "#features" },
            { label: "Apps", href: "#consoles" },
            { label: "Details", href: "#details" },
            { label: "Built with", href: "#built-with" },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="rounded-full px-3.5 py-2 text-sm font-medium text-text-secondary transition-colors duration-100 hover:text-black-primary"
            >
              {l.label}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-2 md:gap-3">
          <Link
            to="/auth/login"
            className="hidden whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium text-text-secondary sm:inline-flex transition-colors duration-100 hover:text-black-primary"
          >
            Sign in
          </Link>
          <Link
            to="/dashboard"
            className="whitespace-nowrap rounded-full bg-black-primary px-4 py-2 text-sm font-medium text-white transition-[transform,background-color] duration-100 hover:bg-primary active:scale-[0.98]"
          >
            Explore the demo
          </Link>
        </div>
      </nav>
    </motion.header>
  );
};

export default LandingNav;
