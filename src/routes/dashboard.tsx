import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Activity, PiggyBank, Repeat2, Wallet } from "lucide-react";

import { LazyChart } from "@/components/charts/lazy-chart";
import { AppShell } from "@/components/layout/app-shell";

import {
  RecommendationBadge,
  StatusBadge,
} from "@/components/leakguard/badges";

import {
  categoryData,
  categoryOptions,
  trendData,
  trendOptions,
} from "@/components/leakguard/chart-configs";

import { StatCard } from "@/components/leakguard/stat-card";

import { currency } from "@/lib/leakguard-data";
import { calculateDashboard } from "@/lib/dashboardAnalytics";
import { supabase } from "@/lib/supabase";
import { generatePDF } from "@/lib/pdfReport";
import { getMerchantLogo } from "@/lib/merchantLogos";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const navigate = useNavigate();

  const [dashboard, setDashboard] = useState<any>(null);

  useEffect(() => {
    checkLogin();
  }, []);

  async function checkLogin() {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      navigate({
        to: "/login",
        replace: true,
      });
      return;
    }

    loadDashboard();
  }

  async function loadDashboard() {
    const { data, error } = await supabase
      .from("transactions")
      .select("*")
      .order("transaction_date", { ascending: true });

    if (error) {
      console.error(error);
      return;
    }

    setDashboard(calculateDashboard(data));
  }

  if (!dashboard) {
    return (
      <AppShell
        title="Dashboard"
        subtitle="Loading dashboard..."
      >
        <div className="glass-card p-10 text-center">
          Loading...
        </div>
      </AppShell>
    );
  }

  const recent = dashboard.subscriptions.slice(0, 6);

  const downloadReport = () => {
    generatePDF({
      monthlyCost: dashboard.monthlyCost,
      activeSubscriptions: dashboard.subscriptions.length,
      leakScore: dashboard.leakScore,
      estimatedSavings: dashboard.potentialSavings,
      subscriptions: dashboard.subscriptions.map((sub: any) => ({
        merchant: sub.merchant,
        recommendation: sub.recommendation,
        latestAmount: sub.lastAmount,
      })),
    });
  };

  return (
  <AppShell title="Dashboard" subtitle="Live financial overview">

    <div className="mb-6 flex justify-end">
      <button
        onClick={downloadReport}
        className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
      >
        📄 Download PDF Report
      </button>
    </div>

    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

      <StatCard
        label="Monthly Subscription Cost"
        value={currency(dashboard.monthlyCost)}
        hint="Live from uploaded statement"
        icon={Wallet}
        tone="primary"
      />

      <StatCard
        label="Active Subscriptions"
        value={dashboard.subscriptions.length.toString()}
        hint="Detected recurring merchants"
        icon={Repeat2}
        tone="secondary"
      />

      <StatCard
        label="Leak Score"
        value={`${dashboard.leakScore}/100`}
        hint={
          dashboard.leakScore > 70
            ? "Low Risk"
            : dashboard.leakScore > 40
            ? "Medium Risk"
            : "High Risk"
        }
        icon={Activity}
        tone="danger"
      />

      <StatCard
        label="Potential Savings"
        value={currency(dashboard.potentialSavings)}
        hint="Estimated monthly savings"
        icon={PiggyBank}
        tone="success"
      />

    </div>

    <div className="mt-6 grid gap-4 lg:grid-cols-[1.6fr_1fr]">

      <section className="glass-card p-5">
        <h2 className="text-base font-bold">
          Monthly Spending Trend
        </h2>

        <p className="mb-4 text-sm text-muted-foreground">
          Based on uploaded transactions
        </p>

        <LazyChart
          kind="line"
          data={trendData}
          options={trendOptions}
          height={280}
        />
      </section>

      <section className="glass-card p-5">
        <h2 className="text-base font-bold">
          Spending by Category
        </h2>

        <p className="mb-4 text-sm text-muted-foreground">
          Category-wise recurring spend
        </p>

        <LazyChart
          kind="doughnut"
          data={categoryData}
          options={categoryOptions}
          height={280}
        />
      </section>

    </div>

      <section className="mt-6 glass-card overflow-hidden">

  <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border p-5">

    <div>
      <h2 className="text-base font-bold">
        Recent Subscriptions
      </h2>

      <p className="text-sm text-muted-foreground">
        AI detected recurring merchants
      </p>
    </div>

    <Link
      to="/subscriptions"
      className="rounded-xl border border-border px-3 py-2 text-sm font-semibold hover:bg-accent"
    >
      View all
    </Link>

  </div>

  <div className="overflow-x-auto">

    <table className="w-full min-w-[700px]">

      <thead>
        <tr className="border-b">
          <th className="px-5 py-3 text-left">Merchant</th>
          <th className="px-5 py-3 text-left">Monthly Cost</th>
          <th className="px-5 py-3 text-left">Status</th>
          <th className="px-5 py-3 text-left">Recommendation</th>
        </tr>
      </thead>

      <tbody>

        {recent.map((sub: any) => (

          <tr key={sub.merchant} className="border-b">

            <td className="px-5 py-4">

              <div className="flex items-center gap-4">

                <div className="h-12 w-12 overflow-hidden rounded-full border border-gray-200 bg-white">

                  <img
                    src={getMerchantLogo(sub.merchant)}
                    alt={sub.merchant}
                    className="h-full w-full object-cover"
                  />

                </div>

                <span className="font-semibold text-base">
                  {sub.merchant}
                </span>

              </div>

            </td>

            <td className="px-5 py-4">
              {currency(sub.lastAmount)}
            </td>

            <td className="px-5 py-4">
              <StatusBadge status="active" />
            </td>

            <td className="px-5 py-4">
              <RecommendationBadge
                value={sub.recommendation}
              />
            </td>

          </tr>

        ))}

      </tbody>

    </table>

  </div>

</section>

</AppShell>
);
}