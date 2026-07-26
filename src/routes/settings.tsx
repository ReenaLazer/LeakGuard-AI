import { createFileRoute } from "@tanstack/react-router";
import { Database, Moon, Sun, User } from "lucide-react";
import { AppShell } from "@/components/layout/app-shell";
import { useLeakGuard } from "@/context/LeakGuardContext";
import { supabase } from "@/lib/supabase";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/settings")({
  head: () => ({
    meta: [
      {
        title: "Settings — LeakGuard AI",
      },
    ],
  }),
  component: SettingsPage,
});

function SettingsPage() {
  const { theme, toggleTheme } = useLeakGuard();

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");

  const [saving, setSaving] = useState(false);

  const [backendConnected, setBackendConnected] = useState(false);

  useEffect(() => {
    loadProfile();
    checkDatabase();
  }, []);

  async function checkDatabase() {
    try {
      const { error } = await supabase
        .from("transactions")
        .select("id")
        .limit(1);

      setBackendConnected(!error);
    } catch {
      setBackendConnected(false);
    }
  }

  async function loadProfile() {
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) return;

    // First try loading from profiles table
    const { data } = await supabase
      .from("profiles")
      .select("*")
      .eq("id", user.id)
      .maybeSingle();

    if (data) {
      setFullName(data.full_name || "");
      setEmail(data.email || "");
      return;
    }

    // If no profile exists yet, use Auth info
    setFullName(user.user_metadata?.full_name || "");
    setEmail(user.email || "");
  }

  async function saveProfile() {
    if (!fullName || !email) {
      alert("Please fill all fields.");
      return;
    }

    setSaving(true);

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      alert("Not logged in.");
      setSaving(false);
      return;
    }

    const { error } = await supabase
      .from("profiles")
      .upsert(
        {
          id: user.id,
          full_name: fullName,
          email: email,
        },
        {
          onConflict: "id",
        }
      );

    setSaving(false);

    if (error) {
      alert(error.message);
    } else {
      alert("Profile saved successfully!");
      loadProfile();
    }
  }

  const initials = fullName
    ? fullName
        .split(" ")
        .map((x) => x[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "AR";

  return (
    <AppShell
      title="Settings"
      subtitle="Profile, appearance and connections"
    >
      <div className="grid gap-4 lg:grid-cols-2">
        {/* PROFILE */}

        <section className="glass-card p-6">
          <div className="flex items-center gap-2">
            <User className="h-4 w-4 text-primary" />
            <h2 className="text-base font-bold">Profile</h2>
          </div>

          <div className="mt-5 flex items-center gap-4">
            <span className="grid h-16 w-16 place-items-center rounded-2xl gradient-primary text-xl font-bold text-white">
              {initials}
            </span>

            <div>
              <p className="font-semibold">
                {fullName || "Your Name"}
              </p>

              <p className="text-sm text-muted-foreground">
                {email || "example@email.com"}
              </p>
            </div>
          </div>

          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            <label className="text-sm font-medium">
              Full name

              <input
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm"
                placeholder="Enter full name"
              />
            </label>

            <label className="text-sm font-medium">
              Email

              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-xl border border-border bg-card px-3 py-2.5 text-sm"
                placeholder="Enter email"
              />
            </label>
          </div>

          <button
            onClick={saveProfile}
            disabled={saving}
            className="mt-5 rounded-xl gradient-primary px-5 py-2.5 text-sm font-semibold text-white shadow-glow disabled:opacity-60"
          >
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </section>

        {/* RIGHT SIDE */}

        <div className="flex flex-col gap-4">
          <section className="glass-card p-6">
            <h2 className="text-base font-bold">
              Appearance
            </h2>

            <div className="mt-4 flex items-center justify-between">
              <div>
                <p className="text-sm font-semibold">
                  Dark mode
                </p>

                <p className="text-sm text-muted-foreground">
                  Currently using the {theme} theme.
                </p>
              </div>

              <button
                onClick={toggleTheme}
                className="inline-flex items-center gap-2 rounded-xl border border-border px-3 py-2.5 text-sm font-semibold hover:bg-accent"
              >
                {theme === "dark"
                  ? <Sun className="h-4 w-4" />
                  : <Moon className="h-4 w-4" />}

                Switch to {theme === "dark" ? "light" : "dark"}
              </button>
            </div>
          </section>

          {/* DATABASE */}

          <section className="glass-card p-6">
            <div className="flex items-center gap-2">
              <Database className="h-4 w-4 text-primary" />

              <h2 className="text-base font-bold">
                Database Connection
              </h2>
            </div>

            <div className="mt-4 flex items-center gap-3">
              <span
                className={
                  backendConnected
                    ? "rounded-full bg-green-500/20 px-3 py-1 text-xs font-semibold text-green-600"
                    : "rounded-full bg-yellow-500/20 px-3 py-1 text-xs font-semibold text-yellow-700"
                }
              >
                {backendConnected ? "Connected" : "Not Connected"}
              </span>

              <p className="text-sm text-muted-foreground">
                Supabase Database
              </p>
            </div>

            <ul className="mt-5 space-y-2">
              <li className="flex items-center justify-between rounded-xl bg-muted p-3">
                <span>profiles</span>
                <span>{backendConnected ? "✓" : "✕"}</span>
              </li>

              <li className="flex items-center justify-between rounded-xl bg-muted p-3">
                <span>transactions</span>
                <span>{backendConnected ? "✓" : "✕"}</span>
              </li>

              <li className="flex items-center justify-between rounded-xl bg-muted p-3">
                <span>subscriptions</span>
                <span>{backendConnected ? "✓" : "✕"}</span>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </AppShell>
  );
}