import type { ReactNode } from "react";

interface CardProps {
  title?: string;
  subtitle?: string;
  action?: ReactNode;
  className?: string;
  children: ReactNode;
}

const Card = ({
  title,
  subtitle,
  action,
  className = "",
  children,
}: CardProps) => (
  <section
    className={`rounded-[22px] bg-white p-5 ring-1 ring-lightborder sm:p-6 ${className}`}
  >
    {(title || action) && (
      <header className="mb-5 flex items-start justify-between gap-3">
        <div>
          {title && (
            <h2 className="text-[15px] font-semibold text-text-primary">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-0.5 text-xs text-text-muted">{subtitle}</p>
          )}
        </div>
        {action}
      </header>
    )}
    {children}
  </section>
);

export default Card;
