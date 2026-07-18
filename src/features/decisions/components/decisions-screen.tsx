import type { getDecisionsPageData } from "@/features/decisions/server/get-decisions-page-data";
import { AppShell } from "@/features/shared/components/app-shell";
import { SectionCard } from "@/features/shared/components/section-card";
import { StatusBadge } from "@/features/shared/components/status-badge";

type DecisionsScreenProps = Awaited<ReturnType<typeof getDecisionsPageData>>;

export function DecisionsScreen({
  currentUser,
  canViewCompensation,
  decisions,
}: DecisionsScreenProps) {
  return (
    <AppShell
      eyebrow="Decisions"
      title="Move from recommendation to offer with a visible audit trail."
      description="Decision-state work is where strong systems start caring about approvals, compensation visibility, and historical traceability."
      activeNav="decisions"
      currentUser={currentUser}
    >
      <section className="grid gap-4 lg:grid-cols-[0.78fr_1.22fr]">
        <SectionCard
          eyebrow="Sensitive fields"
          title="Compensation visibility is permissioned"
          description="This demo user can view compensation because the current role is recruiter. If the active user changed, the page data would change before the UI rendered."
        >
          <div className="rounded-[24px] bg-surface-strong px-4 py-4 text-white">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/60">
              Compensation access
            </p>
            <p className="mt-3 text-3xl font-semibold">
              {canViewCompensation ? "Allowed" : "Restricted"}
            </p>
            <p className="mt-3 text-sm leading-6 text-white/70">
              Roles like recruiter, hiring manager, and admin can see band details in this demo.
            </p>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Decision queue"
          title="Approvals and offers still in motion"
          description="The queue is application-centric so that stage, notes, compensation, and activity history stay tied to the same workflow record."
        >
          <div className="space-y-3">
            {decisions.map((decision) => (
              <article
                key={decision.id}
                className="rounded-[24px] border border-border px-4 py-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-lg font-semibold">{decision.candidate}</p>
                    <p className="mt-1 text-sm text-muted">
                      {decision.role} · {decision.stage}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <StatusBadge tone="accent">
                      {decision.recommendation}
                    </StatusBadge>
                    <StatusBadge
                      tone={
                        decision.status === "offer_sent"
                          ? "success"
                          : decision.status === "approval_pending"
                            ? "warning"
                            : "neutral"
                      }
                    >
                      {decision.status}
                    </StatusBadge>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-6 text-foreground/80">
                  {decision.summary}
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-3">
                  {canViewCompensation && decision.compensationBand ? (
                    <StatusBadge tone="neutral">
                      {decision.compensationBand}
                    </StatusBadge>
                  ) : (
                    <StatusBadge tone="neutral">
                      Compensation hidden or not set
                    </StatusBadge>
                  )}
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    Updated {decision.updatedAt}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </SectionCard>
      </section>
    </AppShell>
  );
}
