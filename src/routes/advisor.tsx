import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { BrainCircuit } from "lucide-react";
import ReactMarkdown from "react-markdown";

import { AppShell } from "@/components/layout/app-shell";
import { supabase } from "@/lib/supabase";
import { generateAdvice } from "@/lib/groq";

export const Route = createFileRoute("/advisor")({
  component: AdvisorPage,
});

function AdvisorPage() {
  const [loading, setLoading] = useState(false);
  const [answer, setAnswer] = useState("");

  useEffect(() => {
    analyze();
  }, []);

  async function analyze() {
    setLoading(true);

    const { data, error } = await supabase
      .from("transactions")
      .select("*");

    if (error || !data) {
      setAnswer("Unable to load transactions.");
      setLoading(false);
      return;
    }

    const grouped: Record<string, any[]> = {};

    data.forEach((t: any) => {
      if (!grouped[t.merchant]) {
        grouped[t.merchant] = [];
      }

      grouped[t.merchant].push(t);
    });

    const subscriptions: any[] = [];

    Object.keys(grouped).forEach((merchant) => {
      const rows = grouped[merchant];

      rows.sort(
        (a, b) =>
          new Date(a.transaction_date).getTime() -
          new Date(b.transaction_date).getTime()
      );

      subscriptions.push({
        merchant,
        transactions: rows.length,
        latestAmount: rows[rows.length - 1].amount,
        previousAmount:
          rows.length > 1
            ? rows[rows.length - 2].amount
            : rows[rows.length - 1].amount,
      });
    });

    try {
      const response = await generateAdvice(subscriptions);
      setAnswer(response);
    } catch (e) {
      console.error(e);
      setAnswer("Unable to contact AI.");
    }

    setLoading(false);
  }

  return (
    <AppShell
      title="AI Advisor"
      subtitle="AI-powered subscription recommendations"
    >
      <div className="glass-card p-6">

        <div className="flex items-center gap-3">

          <BrainCircuit
            size={32}
            className="text-primary"
          />

          <div>
            <h2 className="text-2xl font-bold text-foreground">
              AI Financial Advisor
            </h2>

            <p className="text-muted-foreground">
              Personalized recommendations generated from your uploaded
              transactions.
            </p>
          </div>

        </div>

        <button
          onClick={analyze}
          className="mt-6 rounded-lg bg-blue-600 px-5 py-2 text-white transition hover:bg-blue-700"
        >
          Analyze Again
        </button>

        <div className="mt-6 rounded-xl border border-border bg-card p-6 shadow-sm">

          {loading ? (
            <p className="text-lg text-foreground">
              Analyzing subscriptions...
            </p>
          ) : (
            <div
              className="
                prose
                prose-lg
                max-w-none
                dark:prose-invert
                prose-headings:text-foreground
                prose-p:text-foreground
                prose-strong:text-foreground
                prose-li:text-foreground
                prose-ul:text-foreground
                prose-ol:text-foreground
                prose-code:text-foreground
              "
            >
              <ReactMarkdown>{answer}</ReactMarkdown>
            </div>
          )}

        </div>

      </div>
    </AppShell>
  );
}