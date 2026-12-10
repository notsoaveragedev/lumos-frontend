import { Link } from "react-router-dom";
import Logo from "../../../components/Logo";

const columns = [
  {
    title: "Product",
    links: [
      { label: "Dashboard", to: "/dashboard" },
      { label: "Lessons", to: "/lesson" },
      { label: "Tasks", to: "/tasks" },
      { label: "Community", to: "/community" },
    ],
  },
  {
    title: "Teach and run",
    links: [
      { label: "Studio", to: "/studio" },
      { label: "Questions", to: "/studio/questions" },
      { label: "Earnings", to: "/studio/earnings" },
      { label: "Admin console", to: "/admin" },
    ],
  },
  {
    title: "Account",
    links: [
      { label: "Sign in", to: "/auth/login" },
      { label: "Create an account", to: "/auth/signup" },
      { label: "Reset password", to: "/auth/forgot-password" },
    ],
  },
];

const Footer = () => {
  return (
    <footer className="border-t border-lightborder bg-white">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-10 px-5 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-8">
        <div className="col-span-2 md:col-span-1">
          <Logo iconSize={26} />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-secondary">
            Learning, teaching and running courses, in one calm product.
          </p>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-sm font-semibold text-black-primary">{col.title}</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {col.links.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className="text-sm text-text-secondary transition-colors duration-100 hover:text-primary">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-lightborder">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-5 py-6 text-xs text-text-muted sm:flex-row sm:justify-between md:px-8">
          <p>© {new Date().getFullYear()} Lumos</p>
          <p>Built with React, TypeScript and Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
