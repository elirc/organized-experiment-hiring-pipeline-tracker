import type { ReactNode } from "react";

import { cx } from "@/features/shared/lib/cx";

type SectionCardProps = {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
  children: ReactNode;
};

export function SectionCard({
  eyebrow,
  title,
  description,
  className,
  children,
}: SectionCardProps) {
  return (
    <section
      className={cx(
        "rounded-[32px] border border-border bg-surface p-6 shadow-[0_20px_60px_rgba(22,33,31,0.06)]",
        className,
      )}
    >
      <div className="max-w-3xl">
        <p className="font-mono text-xs uppercase tracking-[0.24em] text-muted">
          {eyebrow}
        </p>
        <h2 className="mt-2 text-2xl font-semibold tracking-[-0.03em] text-foreground">
          {title}
        </h2>
        {description ? (
          <p className="mt-3 text-sm leading-6 text-muted">{description}</p>
        ) : null}
      </div>
      <div className="mt-6">{children}</div>
    </section>
  );
}
