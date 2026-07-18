import type { getDashboardPageData } from "@/features/dashboard/server/get-dashboard-page-data";
import { AppShell } from "@/features/shared/components/app-shell";
import { SectionCard } from "@/features/shared/components/section-card";
import { StatusBadge } from "@/features/shared/components/status-badge";

type DashboardHomeProps = Awaited<ReturnType<typeof getDashboardPageData>>;

export function DashboardHome({
  currentUser,
  metrics,
  stageOverview,
  attentionItems,
  recentActivity,
}: DashboardHomeProps) {
  return (
    <AppShell
      eyebrow="Hiring Operations"
      title="Track every candidate from intake to decision."
      description="This dashboard is intentionally derived from shared service data so a new developer can trace a page from route entry to view-model construction without extra framework noise."
      activeNav="dashboard"
      currentUser={currentUser}
    >
      <section className="grid gap-4 lg:grid-cols-4">
        {metrics.map((metric) => (
          <article
            key={metric.label}
            className="rounded-[28px] border border-border bg-surface p-5 shadow-[0_20px_60px_rgba(22,33,31,0.08)]"
          >
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-muted">
              {metric.label}
            </p>
            <div className="mt-4 flex items-end justify-between gap-3">
              <p className="text-4xl font-semibold text-foreground">
                {metric.value}
              </p>
            </div>
            <p className="mt-3 text-sm leading-6 text-muted">{metric.detail}</p>
          </article>
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.3fr_0.9fr]">
        <SectionCard
          eyebrow="Active pipeline"
          title="Application volume by stage"
          description="The numbers here are aggregated from shared application records, not hard-coded in the component."
        >
          <div className="mt-6 space-y-4">
            {stageOverview.map((stage) => (
              <div
                key={stage.stage}
                className="flex items-center justify-between gap-4 rounded-[24px] border border-border px-4 py-4"
              >
                <div>
                  <p className="text-base font-medium">{stage.stage}</p>
                  <p className="text-sm text-muted">
                    Source of truth lives in the shared application records.
                  </p>
                </div>
                <StatusBadge tone="accent">{stage.count} active</StatusBadge>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Attention queue"
          title="Applications that need the next move"
          description="This section shows the application-centric model at work: next-step ownership belongs to the application, not the candidate or job in isolation."
          className="bg-surface-strong text-white"
        >
          <div className="mt-6 space-y-3">
            {attentionItems.map((item) => (
              <div
                key={item.id}
                className="rounded-[24px] border border-white/10 bg-white/5 p-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-base font-medium">{item.candidate}</p>
                    <p className="text-sm text-white/60">{item.role}</p>
                  </div>
                  <span className="rounded-full bg-white/10 px-3 py-1 font-mono text-xs uppercase tracking-[0.16em] text-white/80">
                    {item.stage}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-6 text-white/70">
                  {item.nextStep}
                </p>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.16em] text-white/60">
                  Due {item.dueAt}
                </p>
              </div>
            ))}
          </div>
        </SectionCard>
      </section>

      <SectionCard
        eyebrow="Activity timeline"
        title="Recent recruiting activity"
        description="The timeline is intentionally fed from shared activity events so the connection between workflow actions and audit history stays obvious."
      >
          <div className="mt-6 space-y-4">
            {recentActivity.map((item) => (
              <div
                key={item.id}
                className="grid gap-2 rounded-[24px] border border-border px-4 py-4 md:grid-cols-[132px_1fr]"
              >
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-muted">
                  {item.when}
                </p>
                <div>
                  <p className="text-base font-medium">{item.title}</p>
                  <p className="mt-1 text-sm leading-6 text-muted">
                    {item.detail}
                  </p>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.16em] text-muted">
                    {item.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
      </SectionCard>
    </AppShell>
  );
}
