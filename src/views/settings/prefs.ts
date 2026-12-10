// Everything the floating save bar tracks. Security and sessions act right away instead.
export interface Prefs {
  name: string;
  username: string;
  email: string;
  location: string;
  bio: string;
  avatar: string; // "photo" or a peep seed
  goal: number; // minutes a day
  days: boolean[]; // Mon to Sun
  time: "morning" | "afternoon" | "night";
  notify: Record<string, boolean>;
  quietHours: boolean;
}

export const initialPrefs: Prefs = {
  name: "Aarav Kapoor",
  username: "aarav",
  email: "aarav.kapoor@lumos.dev",
  location: "Mumbai, India",
  bio: "Turning Figma files into real pages, one spacing scale at a time.",
  avatar: "photo",
  goal: 30,
  days: [true, true, true, true, true, false, false],
  time: "night",
  notify: { replies: true, mentions: true, circles: true, streak: true, courses: false, digest: false },
  quietHours: true,
};

export type SetPrefs = (patch: Partial<Prefs>) => void;
