import { Link, useRouterState } from "@tanstack/react-router";
import {
  BrainCircuit,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Repeat2,
  Settings,
  ShieldCheck,
  Sun,
  TrendingUp,
  Upload,
  X,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { useLeakGuard } from "@/context/LeakGuardContext";
import { cn } from "@/lib/utils";

import { useNavigate } from "@tanstack/react-router";
import { signOut } from "@/lib/auth";

const navItems = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/upload", label: "Upload Statement", icon: Upload },
  { to: "/subscriptions", label: "Subscriptions", icon: Repeat2 },
  { to: "/analytics", label: "Analytics", icon: TrendingUp },
  { to: "/advisor", label: "AI Advisor", icon: BrainCircuit },
  { to: "/settings", label: "Settings", icon: Settings },
] as const;

function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();

  async function handleLogout() {
  await signOut();

  navigate({
    to: "/login",
    replace: true,
  });
}

  return (
    <div className="flex h-full flex-col gap-8 p-5">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl gradient-primary shadow-glow">
          <ShieldCheck className="h-5 w-5 text-primary-foreground" />
        </span>
        <div className="min-w-0">
          <p className="truncate font-display text-base font-extrabold">LeakGuard AI</p>
          <p className="truncate text-xs text-muted-foreground">Subscription intelligence</p>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {navItems.map((item) => {
          const active = pathname === item.to;
          return (
            <Link
              key={item.to}
              to={item.to}
              onClick={onNavigate}
              className={cn(
                "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-sidebar-accent/60",
              )}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="space-y-4">

  <div className="rounded-2xl border border-sidebar-border bg-accent/50 p-4">
    <p className="text-sm font-semibold text-accent-foreground">
      Leak Score 68
    </p>

    <p className="mt-1 text-xs text-muted-foreground">
      You are leaking an estimated $148/mo across silent renewals.
    </p>
  </div>

  <button
    onClick={handleLogout}
    className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-red-700"
  >
    <LogOut className="h-4 w-4" />
    Logout
  </button>

</div>
    </div>
  );
}

export function AppShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useLeakGuard();

  return (
    <div className="flex min-h-screen w-full bg-background">
      <aside className="sticky top-0 hidden h-screen w-[264px] shrink-0 border-r border-sidebar-border bg-sidebar lg:block">
        <SidebarNav />
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-foreground/40" onClick={() => setOpen(false)} />
          <div className="absolute left-0 top-0 h-full w-[264px] bg-sidebar shadow-glow">
            <button
              aria-label="Close navigation"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-4 rounded-lg p-2 text-muted-foreground hover:bg-accent"
            >
              <X className="h-4 w-4" />
            </button>
            <SidebarNav onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border bg-background/80 px-4 py-4 backdrop-blur-xl sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              aria-label="Open navigation"
              onClick={() => setOpen(true)}
              className="rounded-lg border border-border p-2 text-muted-foreground hover:bg-accent lg:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="min-w-0">
              <h1 className="truncate text-xl font-extrabold sm:text-2xl">{title}</h1>
              {subtitle && <p className="truncate text-sm text-muted-foreground">{subtitle}</p>}
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {actions}
            <button
              aria-label="Toggle theme"
              onClick={toggleTheme}
              className="rounded-xl border border-border p-2.5 text-muted-foreground transition-colors hover:bg-accent"
            >
              {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-8 sm:py-8">{children}</main>
      </div>
    </div>
  );
}