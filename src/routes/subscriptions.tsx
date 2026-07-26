import { createFileRoute } from "@tanstack/react-router";
import { Repeat2 } from "lucide-react";
import { useEffect, useState } from "react";

import { AppShell } from "@/components/layout/app-shell";

import {
  PriceIncreaseBadge,
  RecommendationBadge,
} from "@/components/leakguard/badges";

import { currency } from "@/lib/leakguard-data";
import { supabase } from "@/lib/supabase";
import { getMerchantLogo } from "@/lib/merchantLogos";

import {
  analyzeSubscriptions,
  type Subscription,
} from "@/lib/subscriptionAnalyzer";

export const Route = createFileRoute("/subscriptions")({
  component: SubscriptionsPage,
});

interface Transaction {
  id: string;
  transaction_date: string;
  merchant: string;
  description: string;
  amount: number;
  category: string;
}

function SubscriptionsPage() {
  const [subscriptions, setSubscriptions] = useState<Subscription[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSubscriptions();
  }, []);

  async function loadSubscriptions() {
    const { data, error } = await supabase
      .from("transactions")
      .select("*")
      .order("transaction_date", { ascending: true });

    if (error) {
      console.error(error);
      setLoading(false);
      return;
    }

    const result = analyzeSubscriptions(data as Transaction[]);
    setSubscriptions(result);
    setLoading(false);
  }

  if (loading) {
    return (
      <AppShell title="Subscriptions" subtitle="Loading...">
        <div className="glass-card p-10 text-center">
          Loading subscriptions...
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell
      title="Subscriptions"
      subtitle={`${subscriptions.length} recurring subscriptions detected`}
    >
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">

        {subscriptions.map((sub) => (

          <article
            key={sub.merchant}
            className="glass-card flex flex-col gap-4 p-5"
          >

            {/* Merchant Header */}

            <div className="flex items-center gap-4">

              <div className="h-14 w-14 overflow-hidden rounded-full border border-gray-200 bg-white shadow-sm">

                <img
                  src={getMerchantLogo(sub.merchant)}
                  alt={sub.merchant}
                  className="h-full w-full object-cover"
                />

              </div>

              <div>

                <h2 className="text-xl font-bold">
                  {sub.merchant}
                </h2>

                <p className="text-sm text-muted-foreground">
                  Detected Subscription
                </p>

              </div>

            </div>

            {/* Amount */}

            <div className="flex justify-between">

              <div>

                <p className="text-xs text-muted-foreground">
                  Latest Amount
                </p>

                <p className="text-2xl font-bold">
                  {currency(sub.lastAmount)}
                </p>

              </div>

              <div>

                <p className="text-xs text-muted-foreground">
                  Occurrences
                </p>

                <p className="flex items-center gap-1">

                  <Repeat2 className="h-4 w-4" />

                  {sub.frequency}

                </p>

              </div>

            </div>

            {/* Badges */}

            <div className="flex flex-wrap gap-2">

              <PriceIncreaseBadge
                percent={sub.priceIncreased ? 10 : 0}
              />

              <RecommendationBadge
                value={sub.recommendation}
              />

            </div>

            {/* Details */}

            <div className="rounded-xl bg-muted p-4 text-sm">

              <p>

                Previous Charge:
                <strong> {currency(sub.previousAmount)}</strong>

              </p>

              <p>

                Current Charge:
                <strong> {currency(sub.lastAmount)}</strong>

              </p>

              {sub.priceIncreased ? (

                <p className="mt-3 font-semibold text-red-500">
                  ⚠ Price increase detected.
                </p>

              ) : (

                <p className="mt-3 font-semibold text-green-600">
                  ✓ No price increase.
                </p>

              )}

            </div>

          </article>

        ))}

      </div>

    </AppShell>
  );
}