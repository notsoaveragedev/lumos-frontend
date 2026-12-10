import { courses, monthToDate, revenue, totals } from "../data";

export const SHARE = 0.85;
export const REFUND_RATE = 0.016;

export const money = (n: number, cents = false) =>
  `$${n.toLocaleString("en-US", {
    minimumFractionDigits: cents ? 2 : 0,
    maximumFractionDigits: cents ? 2 : 0,
  })}`;

const net = (gross: number) => gross * (1 - REFUND_RATE) * SHARE;

const novemberGross = revenue[29].last;

const monthNames = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

export const months = monthNames.map((month, i) => {
  const gross =
    i === 11
      ? monthToDate.now
      : Math.round(novemberGross * (0.18 + 0.82 * (i / 10) ** 1.6));
  return { month, earned: Math.round(net(gross)), partial: i === 11 };
});

export const nextPayout = {
  amount: +net(novemberGross).toFixed(2),
  date: "Monday, December 15",
  short: "December 15",
  daysLeft: 5,
  cycle: 25 / 30,
  bank: "4821",
};

export const lifetime = Math.round(net(totals.revenue));

export const december = (() => {
  const sales = monthToDate.now;
  const refunds = Math.round(sales * REFUND_RATE);
  const fee = Math.round((sales - refunds) * (1 - SHARE));
  return { sales, refunds, fee, kept: sales - refunds - fee };
})();

const live = courses.filter((c) => c.status === "live");
const liveRevenue = live.reduce((sum, c) => sum + c.revenue, 0);

export const byCourse = live
  .map((c) => ({
    course: c,
    earned: Math.round((december.kept * c.revenue) / liveRevenue),
    share: c.revenue / liveRevenue,
  }))
  .sort((a, b) => b.earned - a.earned);

const paidOn = ["Nov 15", "Oct 15", "Sep 15", "Aug 15"];
const fullNames = ["October", "September", "August", "July"];

export const payouts = paidOn.map((date, i) => ({
  month: fullNames[i],
  date,
  amount: months[9 - i].earned + ((i * 37 + 13) % 100) / 100,
}));

export const buyers = [
  ["Lucía Fernández", "Valencia"],
  ["Daniel Osei", "Kumasi"],
  ["Mia Johansson", "Malmö"],
  ["Rohan Mehta", "Bengaluru"],
  ["Emma Laurent", "Brussels"],
  ["Kenji Watanabe", "Osaka"],
  ["Amara Nwosu", "Abuja"],
  ["Lucas Moreau", "Montréal"],
  ["Sara Lindqvist", "Oslo"],
  ["Diego Alvarez", "Bogotá"],
  ["Fatima Zahra", "Rabat"],
  ["Oliver Grant", "Bristol"],
];

export interface Sale {
  id: number;
  name: string;
  city: string;
  courseId: string;
  title: string;
  earned: number;
  ago: string;
}

export const makeSale = (n: number, ago = "just now"): Sale => {
  const [name, city] = buyers[(n * 5) % buyers.length];
  const course = live[(n * 3) % live.length];
  return {
    id: n,
    name,
    city,
    courseId: course.id,
    title: course.title,
    earned: +(course.price * SHARE).toFixed(2),
    ago,
  };
};

export const recentSales = [
  "2 min ago",
  "6 min ago",
  "11 min ago",
  "19 min ago",
  "26 min ago",
].map((ago, i) => makeSale(i + 1, ago));
