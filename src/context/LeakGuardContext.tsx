import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { sampleTransactions, type Transaction } from "@/lib/leakguard-data";

type Theme = "light" | "dark";

interface LeakGuardValue {
  transactions: Transaction[];
  setTransactions: (rows: Transaction[]) => void;
  clearTransactions: () => void;
  theme: Theme;
  toggleTheme: () => void;
  /** Placeholder until the backend is connected. */
  backendConnected: boolean;
}

const LeakGuardContext = createContext<LeakGuardValue | null>(null);

export function LeakGuardProvider({ children }: { children: ReactNode }) {
 const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const stored = window.localStorage.getItem("leakguard-theme") as Theme | null;
    if (stored === "dark" || stored === "light") setTheme(stored);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((current) => {
      const next = current === "dark" ? "light" : "dark";
      window.localStorage.setItem("leakguard-theme", next);
      return next;
    });
  }, []);

  const clearTransactions = useCallback(() => setTransactions([]), []);

  const value = useMemo(
    () => ({ transactions, setTransactions, clearTransactions, theme, toggleTheme, backendConnected: false }),
    [transactions, clearTransactions, theme, toggleTheme],
  );

  return <LeakGuardContext.Provider value={value}>{children}</LeakGuardContext.Provider>;
}

export function useLeakGuard() {
  const ctx = useContext(LeakGuardContext);
  if (!ctx) throw new Error("useLeakGuard must be used inside LeakGuardProvider");
  return ctx;
}