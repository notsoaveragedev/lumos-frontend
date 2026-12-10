import { useEffect, useRef } from "react";
import createGlobe, { type Arc, type Marker } from "cobe";

interface GlobeProps {
  markers: Marker[];
  arcs?: Arc[];
  className?: string;
}

const PRIMARY: [number, number, number] = [107 / 255, 102 / 255, 222 / 255];

// WebGL globe (cobe, MIT). Spins slowly and can be dragged; stays still for reduced motion.
const Globe = ({ markers, arcs = [], className = "" }: GlobeProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragX = useRef<number | null>(null);
  const offset = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // cobe draws at 2x; the canvas buffer has to match that size.
    const size = () => (canvas.width = canvas.height = canvas.offsetWidth * 2);
    let phi = 3.3; // starts facing India, where the arcs begin
    let frame = 0;

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: size(),
      height: size(),
      phi,
      theta: 0.25,
      dark: 1,
      diffuse: 1.4,
      mapSamples: 16000,
      mapBrightness: 7,
      baseColor: [0.86, 0.85, 0.98],
      markerColor: PRIMARY,
      glowColor: [0.93, 0.93, 0.99],
      markers,
      arcs,
      arcColor: PRIMARY,
      arcWidth: 0.6,
      arcHeight: 0.25,
    });

    const tick = () => {
      if (!still && dragX.current === null) phi += 0.0025;
      globe.update({ phi: phi + offset.current });
      frame = requestAnimationFrame(tick);
    };
    tick();

    const resize = new ResizeObserver(() => globe.update({ width: size(), height: size() }));
    resize.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      globe.destroy();
    };
  }, [markers, arcs]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Globe showing where Lumos learners are"
      className={`aspect-square w-full cursor-grab touch-none active:cursor-grabbing ${className}`}
      onPointerDown={(e) => (dragX.current = e.clientX - offset.current * 200)}
      onPointerMove={(e) => {
        if (dragX.current !== null) offset.current = (e.clientX - dragX.current) / 200;
      }}
      onPointerUp={() => (dragX.current = null)}
      onPointerLeave={() => (dragX.current = null)}
    />
  );
};

export default Globe;
