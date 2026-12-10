import confetti from "canvas-confetti";

// Two side bursts in Lumos colours; skipped for reduced-motion users.
export const celebrate = () => {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const colors = ["#6b66de", "#ebebfb", "#22c55e", "#f59e0b"];
  confetti({ particleCount: 70, angle: 60, spread: 65, origin: { x: 0, y: 0.75 }, colors });
  confetti({ particleCount: 70, angle: 120, spread: 65, origin: { x: 1, y: 0.75 }, colors });
};
