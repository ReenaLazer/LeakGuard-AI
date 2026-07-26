import { createFileRoute } from "@tanstack/react-router";
import { FileSpreadsheet, Trash2, UploadCloud } from "lucide-react";
import Papa from "papaparse";
import { useCallback, useRef, useState } from "react";

import { AppShell } from "@/components/layout/app-shell";
import { useLeakGuard } from "@/context/LeakGuardContext";
import { currency, type Transaction } from "@/lib/leakguard-data";
import { supabase } from "@/lib/supabase";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/upload")({
  head: () => ({
    meta: [
      { title: "Upload Statement — LeakGuard AI" },
      {
        name: "description",
        content:
          "Drag and drop a bank statement CSV to detect recurring payments and subscription leaks.",
      },
      {
        property: "og:title",
        content: "Upload Statement — LeakGuard AI",
      },
      {
        property: "og:description",
        content:
          "Parse your bank CSV locally and prepare transactions for analysis.",
      },
    ],
  }),
  component: UploadPage,
});

interface CsvRow {
  Date?: string;
  Merchant?: string;
  Description?: string;
  Amount?: string;
}

function UploadPage() {
  const { transactions, setTransactions, clearTransactions } = useLeakGuard();

  const [dragging, setDragging] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);

  // ==========================
  // Save Transactions to Supabase
  // ==========================
  const saveTransactions = async (rows: Transaction[]) => {
    const formattedRows = rows.map((row) => ({
      transaction_date: row.date,
      merchant: row.merchant,
      description: row.description,
      amount: row.amount,
      category: "Uncategorized",
    }));

    const { error } = await supabase
      .from("transactions")
      .insert(formattedRows);

    if (error) {
      console.error("Supabase Insert Error:", error);
      setError("Failed to save transactions to Supabase.");
    } else {
      console.log("Transactions saved successfully.");
    }
  };

  // ==========================
  // Parse CSV
  // ==========================
  const parseFile = useCallback(
    (file: File) => {
      setError(null);

      Papa.parse<CsvRow>(file, {
        header: true,
        skipEmptyLines: true,

        complete: async (result) => {
          const rows: Transaction[] = result.data
            .filter((r) => r.Date || r.Merchant)
            .map((r, i) => ({
              id: `csv_${i}`,
              date: (r.Date ?? "").trim(),
              merchant: (r.Merchant ?? "Unknown").trim(),
              description: (r.Description ?? "").trim(),
              amount: Math.abs(
                Number.parseFloat(
                  (r.Amount ?? "0").replace(/[^0-9.-]/g, "")
                ) || 0
              ),
            }));

          if (rows.length === 0) {
            setError(
              "No rows found. Expected columns: Date, Merchant, Description, Amount."
            );
            return;
          }

          setFileName(file.name);
          setTransactions(rows);

          // Save to Supabase
          await saveTransactions(rows);
        },

        error: () => {
          setError(
            "We couldn't read that file. Please upload a valid CSV."
          );
        },
      });
    },
    [setTransactions]
  );

  const total = transactions.reduce((sum, t) => sum + t.amount, 0);

  return (
    <AppShell
      title="Upload Statement"
      subtitle="CSV columns: Date, Merchant, Description, Amount"
    >
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragging(false);

          const file = e.dataTransfer.files?.[0];

          if (file) {
            parseFile(file);
          }
        }}
        className={cn(
          "glass-card flex flex-col items-center justify-center gap-3 border-2 border-dashed p-10 text-center transition-colors",
          dragging
            ? "border-primary bg-accent/60"
            : "border-border"
        )}
      >
        <span className="grid h-14 w-14 place-items-center rounded-2xl gradient-primary shadow-glow">
          <UploadCloud className="h-6 w-6 text-primary-foreground" />
        </span>

        <h2 className="text-lg font-bold">
          Drop your bank statement here
        </h2>

        <p className="max-w-md text-sm text-muted-foreground">
          Files are parsed in your browser and automatically stored in
          Supabase for recurring subscription detection.
        </p>

        <button
          onClick={() => inputRef.current?.click()}
          className="mt-2 rounded-xl gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-glow"
        >
          Browse CSV File
        </button>

        <input
          ref={inputRef}
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={(e) => {
            const file = e.target.files?.[0];

            if (file) {
              parseFile(file);
            }
          }}
        />

        {fileName && (
          <p className="flex items-center gap-2 text-sm font-medium text-green-600">
            <FileSpreadsheet className="h-4 w-4" />
            {fileName} uploaded successfully
          </p>
        )}

        {error && (
          <p className="text-sm font-medium text-red-500">
            {error}
          </p>
        )}
      </div>

      <section className="mt-6 glass-card overflow-hidden">
        <div className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border p-5">
          <div>
            <h2 className="text-base font-bold">
              Parsed Transactions
            </h2>

            <p className="text-sm text-muted-foreground">
              {transactions.length} rows · {currency(total)}
            </p>
          </div>

          <button
            onClick={clearTransactions}
            className="inline-flex items-center gap-2 rounded-xl border border-border px-3 py-2 text-sm font-semibold hover:bg-accent"
          >
            <Trash2 className="h-4 w-4" />
            Clear
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-sm">
            <thead className="bg-muted/60">
              <tr>
                <th className="px-5 py-3 text-left">Date</th>
                <th className="px-5 py-3 text-left">Merchant</th>
                <th className="px-5 py-3 text-left">Description</th>
                <th className="px-5 py-3 text-right">Amount</th>
              </tr>
            </thead>

            <tbody>
              {transactions.map((t) => (
                <tr key={t.id} className="border-t">
                  <td className="px-5 py-3">{t.date}</td>

                  <td className="px-5 py-3 font-semibold">
                    {t.merchant}
                  </td>

                  <td className="px-5 py-3">
                    {t.description}
                  </td>

                  <td className="px-5 py-3 text-right">
                    {currency(t.amount)}
                  </td>
                </tr>
              ))}

              {transactions.length === 0 && (
                <tr>
                  <td
                    colSpan={4}
                    className="px-5 py-10 text-center text-muted-foreground"
                  >
                    No transactions uploaded yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </AppShell>
  );
}