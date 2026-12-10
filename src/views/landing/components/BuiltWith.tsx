import { motion } from "framer-motion";
import {
  SiAntdesign,
  SiFramer,
  SiReact,
  SiReactrouter,
  SiRedux,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";
import { ease } from "../../../lib/motion";

const stack = [
  { name: "React 19", icon: SiReact, color: "#58c4dc" },
  { name: "TypeScript", icon: SiTypescript, color: "#3178c6" },
  { name: "Tailwind CSS v4", icon: SiTailwindcss, color: "#38bdf8" },
  { name: "Ant Design", icon: SiAntdesign, color: "#1677ff" },
  { name: "Framer Motion", icon: SiFramer, color: "#141414" },
  { name: "React Router", icon: SiReactrouter, color: "#ca4245" },
  { name: "Redux Toolkit", icon: SiRedux, color: "#764abc" },
  { name: "Vite", icon: SiVite, color: "#646cff" },
];

/** The technology the product is built with. Recruiters look for this. */
const BuiltWith = () => {
  return (
    <section id="built-with" className="border-y border-lightborder bg-bg-secondary/60">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 py-10 md:flex-row md:justify-between md:px-8">
        <p className="shrink-0 text-sm font-medium text-text-secondary">Built with</p>
        <ul className="grid w-full grid-cols-4 gap-x-6 gap-y-6 sm:grid-cols-8 md:w-auto md:gap-x-9">
          {stack.map((item, i) => (
            <motion.li
              key={item.name}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.5, delay: i * 0.05, ease: ease.out }}
              className="flex justify-center"
            >
              <span
                title={item.name}
                className="group flex h-9 w-9 items-center justify-center text-[26px] text-text-muted transition-colors duration-150"
                style={{ ["--brand" as string]: item.color }}
              >
                <item.icon aria-label={item.name} className="transition-colors duration-150 group-hover:text-[var(--brand)]" />
              </span>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
};

export default BuiltWith;
