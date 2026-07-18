import type { ReactNode } from "react";

import Link from "next/link";

import { StatusBadge } from "@/features/shared/components/status-badge";
import { cx } from "@/features/shared/lib/cx";

export type NavigationKey =
  | "dashboard"
  | "jobs"
  | "candidates"
  | "interviews"
  | "notes"
  | "decisions";

type AppShellProps = {
  eyebrow: string;
  title: string;
  description: string;
  activeNav: NavigationKey;
  currentUser: {
    name: string;
    roleLabel: string;
    focus: string;
  };
  children: ReactNode;
};

const navigationItems: Array<{
  key: NavigationKey;
  label: string;
  href: string;
}> = [
  { key: "dashboard", label: "Dashboard", href: "/" },
  { key: "jobs", label: "Jobs", href: "/jobs" },
  { key: "candidates", label: "Candidates", href: "/candidates" },
  { key: "interviews", label: "Interviews", href: "/interviews" },
  { key: "notes", label: "Notes", href: "/notes" },
  { key: "decisions", label: "Decisions", href: "/decisions" },
];

export function AppShell({
  eyebrow,
  title,
  description,
  activeNav,
  currentUser,
  children,
}: AppShellProps) {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-5 py-6 md:px-8 lg:px-10">
      <header className="rounded-[36px] border border-border bg-surface px-6 py-6 shadow-[0_20px_60px_rgba(22,33,31,0.08)] md:px-8">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-xs uppercase tracking-[0.28em] text-muted">
              {eyebrow}
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-[-0.04em] text-foreground md:text-6xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-7 text-muted md:text-lg">
              {description}
            </p>
          </div>

          <div className="grid gap-2 sm:grid-cols-2 lg:min-w-[320px]">
            <div className="rounded-[24px] bg-surface-strong px-4 py-4 text-white">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/60">
                Current view
              </p>
              <p className="mt-2 text-xl font-medium">{currentUser.name}</p>
              <p className="mt-2 text-sm leading-6 text-white/70">
                {currentUser.roleLabel}. {currentUser.focus}
              </p>
            </div>
            <div className="rounded-[24px] border border-border px-4 py-4">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                Design goal
              </p>
              <p className="mt-2 text-xl font-medium">Study by feature slice</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Thin routes, obvious ownership, and less hunting across generic folders.
              </p>
            </div>
          </div>
        </div>
      </header>

      <nav className="flex flex-wrap items-center gap-3">
        {navigationItems.map((item) => (
          <Link
            key={item.key}
            href={item.href}
            className={cx(
              "rounded-full px-4 py-2 font-mono text-xs uppercase tracking-[0.18em] transition-colors",
              item.key === activeNav
                ? "bg-surface-strong text-white"
                : "border border-border bg-surface text-muted hover:text-foreground",
            )}
          >
            {item.label}
          </Link>
        ))}
        <StatusBadge tone="accent">Feature-first read path</StatusBadge>
      </nav>

      <div className="flex flex-col gap-4">{children}</div>
    </main>
  );
}
