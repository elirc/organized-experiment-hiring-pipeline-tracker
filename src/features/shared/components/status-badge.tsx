import type { ReactNode } from "react";

import { cx } from "@/features/shared/lib/cx";

export type StatusBadgeTone =
  | "neutral"
  | "accent"
  | "success"
  | "warning"
  | "danger";

const toneClasses: Record<StatusBadgeTone, string> = {
  neutral: "border-border bg-surface text-muted",
  accent: "border-transparent bg-accent-soft text-foreground",
  success: "border-transparent bg-[rgba(47,125,92,0.14)] text-success",
  warning: "border-transparent bg-[rgba(217,164,65,0.16)] text-foreground",
  danger: "border-transparent bg-[rgba(186,60,47,0.14)] text-[rgb(140,51,39)]",
};

type StatusBadgeProps = {
  children: ReactNode;
  tone?: StatusBadgeTone;
};

export function StatusBadge({
  children,
  tone = "neutral",
}: StatusBadgeProps) {
  return (
    <span
      className={cx(
        "inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em]",
        toneClasses[tone],
      )}
    >
      {children}
    </span>
  );
}
