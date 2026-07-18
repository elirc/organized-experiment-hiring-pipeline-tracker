import type { getCandidatesPageData } from "@/features/candidates/server/get-candidates-page-data";
import { AppShell } from "@/features/shared/components/app-shell";
import { SectionCard } from "@/features/shared/components/section-card";
import { StatusBadge } from "@/features/shared/components/status-badge";

type CandidatesScreenProps = Awaited<ReturnType<typeof getCandidatesPageData>>;

export function CandidatesScreen({
  currentUser,
  summary,
  applications,
}: CandidatesScreenProps) {
  return (
    <AppShell
      eyebrow="Candidates"
      title="Review candidate progress through the application lens."
      description="A new developer should notice that one person could appear in more than one pipeline, which is why the page is application-centric rather than candidate-global."
      activeNav="candidates"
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

      <SectionCard
        eyebrow="Application queue"
        title="Signals, urgency, and next-step ownership"
        description="This slice is intentionally rich in contextual fields so a learner can see how several related entities become one view model."
      >
        <div className="grid gap-4 xl:grid-cols-2">
          {applications.map((application) => (
            <article
              key={application.id}
              className="rounded-[28px] border border-border p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xl font-semibold">{application.candidate}</p>
                  <p className="mt-1 text-sm text-muted">
                    {application.role} · {application.source}
                  </p>
                </div>
                <StatusBadge tone={application.priorityTone}>
                  {application.priority}
                </StatusBadge>
              </div>

              <p className="mt-4 text-sm leading-6 text-foreground/80">
                {application.summary}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <StatusBadge tone="accent">{application.stage}</StatusBadge>
                <StatusBadge tone="neutral">Score {application.score}</StatusBadge>
              </div>

              <div className="mt-5 space-y-3">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    Next step
                  </p>
                  <p className="mt-2 text-sm leading-6 text-foreground/80">
                    {application.nextStep}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    Assignment signal
                  </p>
                  <p className="mt-2 text-sm leading-6 text-muted">
                    {application.assignment}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    Tags
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {application.tags.map((tag) => (
                      <StatusBadge key={tag} tone="neutral">
                        {tag}
                      </StatusBadge>
                    ))}
                  </div>
                </div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  Due {application.dueAt}
                </p>
              </div>
            </article>
          ))}
        </div>
      </SectionCard>
    </AppShell>
  );
}
