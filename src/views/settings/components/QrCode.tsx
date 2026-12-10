import { motion } from "framer-motion";

const N = 21;

// Corner "finder" squares with a blank margin, like a real QR code. -1 means "not a finder cell".
const inFinder = (x: number, y: number) => {
  for (const [fx, fy] of [[0, 0], [N - 7, 0], [0, N - 7]]) {
    const dx = x - fx;
    const dy = y - fy;
    if (dx >= -1 && dx <= 7 && dy >= -1 && dy <= 7) {
      if (dx < 0 || dy < 0 || dx > 6 || dy > 6) return 0;
      const edge = dx === 0 || dx === 6 || dy === 0 || dy === 6;
      const core = dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4;
      return edge || core ? 1 : 0;
    }
  }
  return -1;
};

// Demo pattern: fixed pseudo random cells, so it looks real but never changes.
const CELLS = Array.from({ length: N * N }, (_, i) => {
  const x = i % N;
  const y = Math.floor(i / N);
  const finder = inFinder(x, y);
  if (finder !== -1) return finder === 1;
  return (x * 7 + y * 13 + x * y) % 5 < 2;
});

// A mock QR code with a scan line sweeping over it.
const QrCode = () => (
  <div className="relative overflow-hidden rounded-2xl bg-white p-3 ring-1 ring-lightborder">
    <div className="grid gap-px" style={{ gridTemplateColumns: `repeat(${N}, 1fr)` }}>
      {CELLS.map((on, i) => (
        <span key={i} className={`aspect-square rounded-[1px] ${on ? "bg-black-primary" : ""}`} />
      ))}
    </div>
    <motion.span
      animate={{ y: ["-10%", "1100%", "-10%"] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      className="absolute inset-x-0 top-0 h-[9%] bg-gradient-to-b from-transparent via-primary/40 to-transparent"
    />
  </div>
);

export default QrCode;
