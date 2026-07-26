import { analyzeSubscriptions } from "./subscriptionAnalyzer";

export function calculateDashboard(transactions: any[]) {
  const subscriptions = analyzeSubscriptions(transactions);

  const monthlyCost = subscriptions.reduce(
    (sum, s) => sum + s.lastAmount,
    0
  );

  const priceIncreases = subscriptions.filter(
    (s) => s.priceIncreased
  ).length;

  const potentialSavings = subscriptions.reduce((sum, s) => {
    if (s.recommendation === "cancel") return sum + s.lastAmount;
    if (s.recommendation === "downgrade") return sum + s.lastAmount * 0.25;
    return sum;
  }, 0);

  let leakScore = 100;

  leakScore -= subscriptions.length * 4;
  leakScore -= priceIncreases * 12;
  leakScore -= Math.min(monthlyCost / 100, 20);

  leakScore = Math.max(0, Math.round(leakScore));

  return {
    subscriptions,
    monthlyCost,
    potentialSavings,
    leakScore,
  };
}