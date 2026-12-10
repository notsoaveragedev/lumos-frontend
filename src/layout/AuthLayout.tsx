import { Link, useLocation, useOutlet } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ConfigProvider, type ThemeConfig } from "antd";
import { LuArrowLeft } from "react-icons/lu";
import Logo from "../components/Logo";
import LumenRays from "../components/fx/LumenRays";
import AuthBrandPanel from "../views/auth/components/AuthBrandPanel";
import { ease } from "../lib/motion";

// Softer, taller controls with a primary focus glow, for the auth forms only.
const focusGlow = "0 0 0 4px rgba(107,102,222,0.12)";
const authTheme: ThemeConfig = {
  components: {
    Input: {
      controlHeight: 46,
      borderRadius: 12,
      activeShadow: focusGlow,
      paddingInline: 14,
    },
    Select: {
      controlHeight: 46,
      borderRadius: 12,
      activeOutlineColor: "rgba(107,102,222,0.12)",
    },
    DatePicker: {
      controlHeight: 46,
      borderRadius: 12,
      activeShadow: focusGlow,
    },
    Button: {
      controlHeight: 46,
      borderRadius: 12,
      fontWeight: 600,
      primaryShadow: "0 10px 24px -10px rgba(107,102,222,0.75)",
    },
  },
};

const AuthLayout = () => {
  const outlet = useOutlet();
  const { pathname } = useLocation();
  const reduce = useReducedMotion();

  return (
    <ConfigProvider theme={authTheme}>
      <div className="relative flex h-[100dvh] w-full overflow-hidden bg-white">
        {/* Illustrated, lit panel on large screens */}
        <div className="hidden h-full p-3 lg:block lg:w-[58%] xl:w-[62%]">
          <div className="h-full overflow-hidden rounded-[28px]">
            <AuthBrandPanel />
          </div>
        </div>

        {/* Form column */}
        <div className="relative flex min-w-0 flex-1 flex-col overflow-y-auto">
          {/* Compact lit header on small screens */}
          <div className="relative shrink-0 overflow-hidden bg-gradient-to-br from-primary to-[#8a86e8] px-6 pb-10 pt-6 lg:hidden">
            <LumenRays
              tone="light"
              className="left-1/2 top-0 h-[220px] w-[520px] -translate-x-1/2"
              spread={60}
              intensity={0.8}
            />
            <div className="relative flex items-center justify-between">
              <Link to="/" aria-label="Lumos home">
                <Logo tone="light" iconSize={26} />
              </Link>
              <Link
                to="/"
                className="text-xs font-medium text-white/80 transition-colors hover:text-white"
              >
                Back to home
              </Link>
            </div>
            <p className="relative mt-6 text-sm font-medium text-white/80">
              Learning that lights up.
            </p>
          </div>

          <Link
            to="/"
            className="absolute right-8 top-8 hidden items-center gap-1.5 text-xs font-medium text-text-muted transition-colors duration-100 hover:text-primary lg:flex"
          >
            <LuArrowLeft size={14} />
            Back to home
          </Link>

          <div className="-mt-5 flex flex-1 items-start justify-center rounded-t-[24px] bg-white px-6 pb-10 pt-9 sm:px-10 lg:mt-0 lg:items-center lg:rounded-none lg:py-12">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={pathname}
                className="w-full max-w-[400px]"
                initial={reduce ? false : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={reduce ? undefined : { opacity: 0, x: -16 }}
                transition={{ duration: 0.3, ease: ease.out }}
              >
                {outlet}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </ConfigProvider>
  );
};

export default AuthLayout;
