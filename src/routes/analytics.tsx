import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { AppShell } from "@/components/layout/app-shell";
import { LazyChart } from "@/components/charts/lazy-chart";
import { LeakGauge } from "@/components/leakguard/leak-gauge";
import { supabase } from "@/lib/supabase";

export const Route = createFileRoute("/analytics")({
  component: AnalyticsPage,
});

function AnalyticsPage() {
  const [transactions, setTransactions] = useState<any[]>([]);
  const [leakScore, setLeakScore] = useState(0);
  const isDark = document.documentElement.classList.contains("dark");

  const textColor = isDark ? "#FFFFFF" : "#374151";

  const gridColor = isDark
  ? "rgba(255,255,255,0.08)"
  : "rgba(0,0,0,0.08)";
  
  useEffect(() => {
    loadTransactions();
  }, []);

  async function loadTransactions() {
    const { data, error } = await supabase
      .from("transactions")
      .select("*");

    if (error) {
      console.log(error);
      return;
    }

    setTransactions(data || []);

    calculateLeakScore(data || []);
  }

  function calculateLeakScore(rows: any[]) {
    let score = 100;

    const merchants = [...new Set(rows.map((r) => r.merchant))];

    merchants.forEach((merchant) => {
      const list = rows
        .filter((r) => r.merchant === merchant)
        .sort(
          (a, b) =>
            new Date(a.transaction_date).getTime() -
            new Date(b.transaction_date).getTime()
        );

      if (list.length >= 2) {
        const last = Number(list[list.length - 1].amount);
        const prev = Number(list[list.length - 2].amount);

        if (last > prev) {
          score -= 10;
        }
      }
    });

    if (score < 0) score = 0;

    setLeakScore(score);
  }

  //------------------------------------------
  // Total Spending
  //------------------------------------------

  const totalSpent = transactions.reduce(
    (sum, t) => sum + Number(t.amount),
    0
  );

  //------------------------------------------
  // Merchant totals
  //------------------------------------------

  const merchantTotals: Record<string, number> = {};

  transactions.forEach((t) => {
    merchantTotals[t.merchant] =
      (merchantTotals[t.merchant] || 0) + Number(t.amount);
  });

  const merchantLabels = Object.keys(merchantTotals);

  const merchantAmounts = Object.values(merchantTotals);

  //------------------------------------------
  // Monthly totals
  //------------------------------------------

  const monthTotals: Record<string, number> = {};

  transactions.forEach((t) => {
    const month = new Date(t.transaction_date).toLocaleString("default", {
      month: "short",
    });

    monthTotals[month] =
      (monthTotals[month] || 0) + Number(t.amount);
  });

  const monthLabels = Object.keys(monthTotals);

  const monthAmounts = Object.values(monthTotals);

  //------------------------------------------

  const pieData = {
  labels: merchantLabels,
  datasets: [
    {
      data: merchantAmounts,
      backgroundColor: [
        "#E50914", // Netflix
        "#1DB954", // Spotify
        "#00C4CC", // Canva
        "#000000", // Uber
        "#EF4F5F", // Zomato
        "#00A8E1", // Amazon Prime
        "#113CCF", // Disney+
        "#FF0000", // YouTube
        "#10A37F", // ChatGPT
        "#0078D4", // Microsoft
        "#FF6F00", // Adobe
        "#FA243C", // Apple Music
        "#FC8019", // Swiggy
        "#4285F4", // Google One
      ],
      borderColor: "#ffffff",
      borderWidth: 0.5,
      hoverOffset: 15,
    },
  ],
};

  const lineData = {
  labels: monthLabels,
  datasets: [
    {
      label: "Monthly Spending",
      data: monthAmounts,

      borderColor: "#2563EB",

      backgroundColor: "rgba(37,99,235,0.15)",

      pointBackgroundColor: "#2563EB",

      pointBorderColor: "#ffffff",

      pointRadius: 6,

      pointHoverRadius: 8,

      borderWidth: 4,

      fill: true,

      tension: 0.4,
    },
  ],
};

  //------------------------------------------

  return (
    <AppShell
      title="Analytics"
      subtitle="Live analytics from uploaded transactions"
    >
      <div className="grid gap-4 lg:grid-cols-2">

        <section className="glass-card p-5">
          <h2 className="text-xl font-bold">
            Spending by Merchant
          </h2>

          <p className="mb-4 text-muted-foreground">
            Distribution of uploaded spending.
          </p>

          <LazyChart
  kind="doughnut"
  data={pieData}
  options={{
  responsive: true,
  maintainAspectRatio: false,
  cutout: "55%",
  plugins: {
    legend: {
      position: "top",
      labels: {
        color: textColor,
        font: {
          size: 14,
          weight: "bold",
        },
      },
    },
  },
}}
  height={300}
/>
          
        </section>

        <section className="glass-card p-5">
          <h2 className="text-xl font-bold">
            Monthly Spending
          </h2>

          <p className="mb-4 text-muted-foreground">
            Based on uploaded CSV data.
          </p>

          <LazyChart
  kind="line"
  data={lineData}
  options={{
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      labels: {
        color: textColor,
        font: {
          size: 14,
          weight: "bold",
        },
      },
    },
  },
  scales: {
    x: {
      ticks: {
        color: textColor,
      },
      grid: {
        color: gridColor,
      },
    },
    y: {
      ticks: {
        color: textColor,
      },
      grid: {
        color: gridColor,
      },
    },
  },
}}
  height={300}
/>
        </section>

      </div>

      <div className="grid gap-4 mt-6 lg:grid-cols-2">

        <section className="glass-card p-5">

          <h2 className="text-xl font-bold mb-4">
            Leak Score
          </h2>

          <LeakGauge score={leakScore} />

        </section>

        <section className="glass-card p-5">

          <h2 className="text-xl font-bold mb-4">
            Summary
          </h2>

          <div className="space-y-3">

            <div className="flex justify-between">
              <span>Total Transactions</span>
              <strong>{transactions.length}</strong>
            </div>

            <div className="flex justify-between">
              <span>Total Spending</span>
              <strong>${totalSpent.toFixed(2)}</strong>
            </div>

            <div className="flex justify-between">
              <span>Recurring Merchants</span>
              <strong>{merchantLabels.length}</strong>
            </div>

            <div className="flex justify-between">
              <span>Leak Score</span>
              <strong>{leakScore}/100</strong>
            </div>

          </div>

        </section>

      </div>
    </AppShell>
  );
}