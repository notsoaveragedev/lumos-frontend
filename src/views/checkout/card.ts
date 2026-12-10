// Card helpers: brand detection, formatting while typing, and the Luhn checksum.

export type Brand = "visa" | "mastercard" | "amex" | "rupay" | "unknown";

export const BRAND_NAMES: Record<Brand, string> = {
  visa: "VISA",
  mastercard: "Mastercard",
  amex: "AMEX",
  rupay: "RuPay",
  unknown: "",
};

export const digits = (s: string) => s.replace(/\D/g, "");

export const detectBrand = (number: string): Brand => {
  const n = digits(number);
  if (/^3[47]/.test(n)) return "amex";
  if (/^(60|65|81|82|508)/.test(n)) return "rupay";
  if (/^(5[1-5]|2[2-7])/.test(n)) return "mastercard";
  if (/^4/.test(n)) return "visa";
  return "unknown";
};

// Amex is 15 digits in 4-6-5 groups, everything else 16 digits in fours.
export const cardLength = (brand: Brand) => (brand === "amex" ? 15 : 16);
export const cvcLength = (brand: Brand) => (brand === "amex" ? 4 : 3);

export const formatNumber = (value: string) => {
  const brand = detectBrand(value);
  const n = digits(value).slice(0, cardLength(brand));
  const groups = brand === "amex" ? [4, 6, 5] : [4, 4, 4, 4];
  const parts: string[] = [];
  let i = 0;
  for (const size of groups) {
    if (i >= n.length) break;
    parts.push(n.slice(i, i + size));
    i += size;
  }
  return parts.join(" ");
};

export const formatExpiry = (value: string) => {
  let n = digits(value).slice(0, 4);
  if (n.length === 1 && Number(n) > 1) n = `0${n}`; // "4" becomes "04"
  return n.length > 2 ? `${n.slice(0, 2)}/${n.slice(2)}` : n;
};

// The checksum every real card number passes.
export const luhn = (number: string) => {
  const n = digits(number);
  let sum = 0;
  for (let i = 0; i < n.length; i++) {
    let d = Number(n[n.length - 1 - i]);
    if (i % 2 === 1) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
  }
  return n.length > 0 && sum % 10 === 0;
};

export const expiryValid = (value: string) => {
  const [mm, yy] = value.split("/").map(Number);
  if (!mm || mm > 12 || yy === undefined || value.length < 5) return false;
  const now = new Date();
  const year = 2000 + yy;
  return year > now.getFullYear() || (year === now.getFullYear() && mm >= now.getMonth() + 1);
};
