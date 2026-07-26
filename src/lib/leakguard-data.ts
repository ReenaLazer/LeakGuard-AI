export type Recommendation = "keep" | "cancel" | "downgrade";
export type BillingFrequency = "monthly" | "quarterly" | "yearly";

/** Mirrors the planned `transactions` table in the database. */
export interface Transaction {
  id: string;
  date: string;
  merchant: string;
  description: string;
  amount: number;
}

/** Mirrors the planned `subscriptions` table in the database. */
export interface Subscription {
  id: string;
  merchant: string;
  category: string;
  averageCost: number;
  previousCost: number;
  frequency: BillingFrequency;
  lastCharged: string;
  status: "active" | "paused" | "trial";
  recommendation: Recommendation;
  note: string;
}

export const subscriptions: Subscription[] = [
  { id: "sub_1", merchant: "Netflix", category: "Entertainment", averageCost: 15.49, previousCost: 15.49, frequency: "monthly", lastCharged: "2026-07-12", status: "active", recommendation: "keep", note: "Used 18 nights last month — solid value." },
  { id: "sub_2", merchant: "Spotify Premium", category: "Entertainment", averageCost: 11.99, previousCost: 9.99, frequency: "monthly", lastCharged: "2026-07-04", status: "active", recommendation: "cancel", note: "No listening activity detected in 74 days." },
  { id: "sub_3", merchant: "Canva Pro", category: "Software", averageCost: 14.99, previousCost: 12.99, frequency: "monthly", lastCharged: "2026-07-09", status: "active", recommendation: "downgrade", note: "Free tier covers your last 3 months of exports." },
  { id: "sub_4", merchant: "Adobe Creative Cloud", category: "Software", averageCost: 59.99, previousCost: 54.99, frequency: "monthly", lastCharged: "2026-07-18", status: "active", recommendation: "downgrade", note: "Single-app plan would save $39.99/mo." },
  { id: "sub_5", merchant: "PureGym", category: "Health", averageCost: 39.0, previousCost: 39.0, frequency: "monthly", lastCharged: "2026-07-01", status: "active", recommendation: "cancel", note: "Two check-ins in six months." },
  { id: "sub_6", merchant: "iCloud+ 2TB", category: "Software", averageCost: 9.99, previousCost: 9.99, frequency: "monthly", lastCharged: "2026-07-15", status: "active", recommendation: "keep", note: "Storage at 71% — right sized." },
  { id: "sub_7", merchant: "The Times", category: "News", averageCost: 26.0, previousCost: 18.0, frequency: "monthly", lastCharged: "2026-07-21", status: "active", recommendation: "cancel", note: "Intro price ended, +44% silent increase." },
  { id: "sub_8", merchant: "Notion Plus", category: "Software", averageCost: 96.0, previousCost: 96.0, frequency: "yearly", lastCharged: "2026-03-02", status: "active", recommendation: "keep", note: "Daily usage across 4 workspaces." },
  { id: "sub_9", merchant: "HelloFresh", category: "Food", averageCost: 68.5, previousCost: 61.0, frequency: "monthly", lastCharged: "2026-07-19", status: "paused", recommendation: "downgrade", note: "Switch to 2 meals/week plan." },
];

export const monthlyTrend = [
  { month: "Feb", amount: 214 },
  { month: "Mar", amount: 232 },
  { month: "Apr", amount: 248 },
  { month: "May", amount: 261 },
  { month: "Jun", amount: 279 },
  { month: "Jul", amount: 296 },
];

export const categorySpend = [
  { category: "Software", amount: 92.97 },
  { category: "Entertainment", amount: 27.48 },
  { category: "Health", amount: 39.0 },
  { category: "Food", amount: 68.5 },
  { category: "News", amount: 26.0 },
];

export const sampleTransactions: Transaction[] = [
  { id: "txn_1", date: "2026-07-21", merchant: "The Times", description: "TIMES DIGITAL SUBSCRIPTION", amount: 26.0 },
  { id: "txn_2", date: "2026-07-19", merchant: "HelloFresh", description: "HELLOFRESH WEEKLY BOX", amount: 68.5 },
  { id: "txn_3", date: "2026-07-18", merchant: "Adobe Creative Cloud", description: "ADOBE *CREATIVE CLD", amount: 59.99 },
  { id: "txn_4", date: "2026-07-15", merchant: "iCloud+ 2TB", description: "APPLE.COM/BILL", amount: 9.99 },
  { id: "txn_5", date: "2026-07-12", merchant: "Netflix", description: "NETFLIX.COM STANDARD", amount: 15.49 },
];

export const monthlyCost = subscriptions
  .filter((s) => s.status !== "paused")
  .reduce((total, s) => total + normalizeMonthly(s), 0);

export const potentialSavings = subscriptions
  .filter((s) => s.recommendation === "cancel")
  .reduce((total, s) => total + normalizeMonthly(s), 0) +
  subscriptions
    .filter((s) => s.recommendation === "downgrade")
    .reduce((total, s) => total + normalizeMonthly(s) * 0.5, 0);

export const leakScore = 68;

export function normalizeMonthly(sub: Subscription) {
  if (sub.frequency === "yearly") return sub.averageCost / 12;
  if (sub.frequency === "quarterly") return sub.averageCost / 3;
  return sub.averageCost;
}

export function priceIncrease(sub: Subscription) {
  if (sub.previousCost <= 0 || sub.averageCost <= sub.previousCost) return 0;
  return Math.round(((sub.averageCost - sub.previousCost) / sub.previousCost) * 100);
}

export function currency(value: number) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
}

export const chartPalette = {
  primary: "#4F46E5",
  secondary: "#06B6D4",
  success: "#22C55E",
  warning: "#F59E0B",
  danger: "#EF4444",
};