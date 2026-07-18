import type { getJobsPageData } from "@/features/jobs/server/get-jobs-page-data";
import { AppShell } from "@/features/shared/components/app-shell";
import { SectionCard } from "@/features/shared/components/section-card";
import { StatusBadge } from "@/features/shared/components/status-badge";

type JobsScreenProps = Awaited<ReturnType<typeof getJobsPageData>>;

export function JobsScreen({
  currentUser,
  summary,
  highlightedJob,
  jobRows,
}: JobsScreenProps) {
  return (
    <AppShell
      eyebrow="Jobs"
      title="Keep requisitions, stage design, and pipeline pressure in view."
      description="This page shows how a feature slice can own a workflow screen while still leaning on shared service-layer data."
      activeNav="jobs"
      currentUser={currentUser}
    >
      <section className="grid gap-4 md:grid-cols-3">
        {summary.map((item) => (
          <article
            key={item.label}
            className="rounded-[28px] border border-border bg-surface p-5"
          >
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-muted">
              {item.label}
            </p>
            <p className="mt-4 text-4xl font-semibold">{item.value}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.15fr_0.85fr]">
        <SectionCard
          eyebrow="Requisition table"
          title="What each role needs next"
          description="A strong first reading exercise is tracing how each row is derived from jobs plus application records."
        >
          <div className="space-y-3">
            {jobRows.map((row) => (
              <div
                key={row.id}
                className="grid gap-4 rounded-[24px] border border-border px-4 py-4 lg:grid-cols-[1.2fr_0.85fr_0.85fr_1.3fr]"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-lg font-semibold">{row.title}</p>
                    <StatusBadge tone={row.priorityTone}>{row.priority}</StatusBadge>
                  </div>
                  <p className="mt-2 text-sm text-muted">
                    {row.team} · {row.location} · {row.headcount} headcount
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    Active applications
                  </p>
                  <p className="mt-2 text-2xl font-semibold">
                    {row.activeApplications}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    Stages in play
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {row.openStages.length > 0 ? (
                      row.openStages.map((stage) => (
                        <StatusBadge key={stage}>{stage}</StatusBadge>
                      ))
                    ) : (
                      <StatusBadge tone="neutral">No activity</StatusBadge>
                    )}
                  </div>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    Current bottleneck
                  </p>
                  <p className="mt-2 text-sm leading-6 text-foreground/80">
                    {row.bottleneck}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Stage design"
          title={`${highlightedJob.title} workflow template`}
          description="In a production system this would likely become admin-managed configuration. For now it lives in shared seed data so the read path stays visible."
        >
          <div className="space-y-3">
            {highlightedJob.stages.map((stage, index) => (
              <div
                key={stage}
                className="flex items-center justify-between rounded-[24px] border border-border px-4 py-4"
              >
                <div>
                  <p className="text-base font-medium">{stage}</p>
                  <p className="text-sm text-muted">
                    Template step {index + 1} for {highlightedJob.team}.
                  </p>
                </div>
                <StatusBadge tone="accent">Stage</StatusBadge>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>
    </AppShell>
  );
}
