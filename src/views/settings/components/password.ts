// Password rules, shared by the meter and the update button.
export const RULES = [
  { label: "8 or more characters", test: (p: string) => p.length >= 8 },
  { label: "A capital letter", test: (p: string) => /[A-Z]/.test(p) },
  { label: "A number", test: (p: string) => /\d/.test(p) },
  { label: "A symbol", test: (p: string) => /[^A-Za-z0-9]/.test(p) },
];

export const strength = (p: string) => RULES.filter((r) => r.test(p)).length;
