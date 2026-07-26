export interface Subscription {
  merchant: string;
  frequency: number;
  lastAmount: number;
  previousAmount: number;
  priceIncreased: boolean;
  recommendation: "keep" | "cancel" | "downgrade";
}

export function analyzeSubscriptions(transactions: any[]): Subscription[] {
  const grouped: Record<string, any[]> = {};

  transactions.forEach((t) => {
    if (!grouped[t.merchant]) {
      grouped[t.merchant] = [];
    }

    grouped[t.merchant].push(t);
  });

  const subscriptions: Subscription[] = [];

  Object.keys(grouped).forEach((merchant) => {
    const rows = grouped[merchant];

    // Only merchants with 2 or more transactions are treated as subscriptions
    if (rows.length >= 2) {
      rows.sort(
        (a, b) =>
          new Date(a.transaction_date).getTime() -
          new Date(b.transaction_date).getTime()
      );

      const previous = Number(rows[rows.length - 2].amount);
      const last = Number(rows[rows.length - 1].amount);

      subscriptions.push({
        merchant,
        frequency: rows.length,
        lastAmount: last,
        previousAmount: previous,
        priceIncreased: last > previous,

        recommendation:
          last > previous
            ? "downgrade"
            : rows.length >= 3
            ? "keep"
            : "cancel",
      });
    }
  });

  return subscriptions;
}