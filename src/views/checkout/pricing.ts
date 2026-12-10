// Promo codes and the order maths, shared by the summary and the receipt.
export const CODES: Record<string, { label: string; off: (subtotal: number) => number }> = {
  LUMOS20: { label: "20% off", off: (s) => s * 0.2 },
  FIRSTCLASS: { label: "$10 off", off: (s) => Math.min(10, s) },
};

export const totals = (subtotal: number, code: string | null) => {
  const discount = code ? CODES[code].off(subtotal) : 0;
  const tax = (subtotal - discount) * 0.1;
  return { discount, tax, total: subtotal - discount + tax };
};
