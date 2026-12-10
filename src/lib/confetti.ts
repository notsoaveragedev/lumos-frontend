import confetti from "canvas-confetti";

const colors = ["#6b66de", "#5b56ce", "#22c55e", "#f59e0b", "#ef4444"];

// One page-level canvas drawn on the main thread (no worker), so it works in every browser.
let fire: confetti.CreateTypes | null = null;
const getFire = () => {
  if (!fire) {
    const canvas = document.createElement("canvas");
    canvas.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:1000";
    document.body.appendChild(canvas);
    fire = confetti.create(canvas, { resize: true, useWorker: false, disableForReducedMotion: true });
  }
  return fire;
};

// Pop at a screen point, e.g. where a task was ticked or dropped.
export const popAt = (x: number, y: number) =>
  getFire()({ particleCount: 60, spread: 100, startVelocity: 32, ticks: 160, origin: { x: x / innerWidth, y: y / innerHeight }, colors });

// Medium burst from the middle, for a new task.
export const burst = () =>
  getFire()({ particleCount: 80, spread: 90, startVelocity: 38, origin: { x: 0.5, y: 0.6 }, colors });

// Big two-sided burst for clearing the day.
export const celebrate = () => {
  const base = { particleCount: 90, spread: 70, startVelocity: 45, colors };
  getFire()({ ...base, angle: 60, origin: { x: 0, y: 0.8 } });
  getFire()({ ...base, angle: 120, origin: { x: 1, y: 0.8 } });
};
