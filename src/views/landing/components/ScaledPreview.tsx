import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

interface ScaledPreviewProps {
  /** Width the content is laid out at before scaling. */
  width: number;
  /** Height the content is laid out at before scaling. */
  height: number;
  children: ReactNode;
  className?: string;
}

/**
 * Renders a real app screen at its natural size, then scales it to fit the
 * available width. The content is inert: it is a picture of the product made
 * from the product's own components.
 */
const ScaledPreview = ({ width, height, children, className = "" }: ScaledPreviewProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / width);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, [width]);

  return (
    <div ref={ref} className={`relative w-full overflow-hidden ${className}`} style={{ height: height * scale }}>
      <div
        inert
        aria-hidden
        className="pointer-events-none select-none"
        style={{ width, height, transform: `scale(${scale})`, transformOrigin: "0 0" }}
      >
        {children}
      </div>
    </div>
  );
};

export default ScaledPreview;
