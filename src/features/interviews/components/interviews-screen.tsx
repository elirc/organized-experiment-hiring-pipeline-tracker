import type { getInterviewsPageData } from "@/features/interviews/server/get-interviews-page-data";
import { AppShell } from "@/features/shared/components/app-shell";
import { SectionCard } from "@/features/shared/components/section-card";
import { StatusBadge } from "@/features/shared/components/status-badge";

type InterviewsScreenProps = Awaited<
  ReturnType<typeof getInterviewsPageData>
>;

export function InterviewsScreen({
  currentUser,
  overdueFeedback,
  schedule,
  interviewerLoad,
}: InterviewsScreenProps) {
  return (
    <AppShell
      eyebrow="Interviews"
      title="Coordinate schedules without losing the feedback trail."
      description="The interview slice shows how scheduling data intersects with permissions, feedback status, and application stage."
      activeNav="interviews"
      currentUser={currentUser}
    >
      <section className="grid gap-4 lg:grid-cols-[1.2fr_0.8fr]">
        <SectionCard
          eyebrow="Upcoming schedule"
          title="Sessions the team is actively coordinating"
          description="A good review exercise is comparing interview records to their parent application records and seeing what context belongs where."
        >
          <div className="space-y-3">
            {schedule.map((item) => (
              <div
                key={item.id}
                className="grid gap-4 rounded-[24px] border border-border px-4 py-4 md:grid-cols-[1.2fr_1fr_1fr]"
              >
                <div>
                  <p className="text-base font-medium">{item.title}</p>
                  <p className="mt-1 text-sm text-muted">
                    {item.candidate} · {item.role}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    Scheduled
                  </p>
                  <p className="mt-2 text-sm leading-6 text-foreground/80">
                    {item.scheduledAt}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StatusBadge tone="accent">{item.stage}</StatusBadge>
                  <StatusBadge
                    tone={
                      item.feedbackStatus === "overdue"
                        ? "danger"
                        : item.feedbackStatus === "submitted"
                          ? "success"
                          : "neutral"
                    }
                  >
                    {item.feedbackStatus}
                  </StatusBadge>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <div className="grid gap-4">
          <SectionCard
            eyebrow="Feedback risk"
            title="Completed interviews still waiting on notes"
            description="Overdue feedback is one of the easiest recruiting bottlenecks to miss if the data model is too loose."
          >
            <p className="text-5xl font-semibold">{overdueFeedback}</p>
            <p className="mt-3 text-sm leading-6 text-muted">
              Completed sessions currently marked with overdue feedback status.
            </p>
          </SectionCard>

          <SectionCard
            eyebrow="Interviewer load"
            title="Who is carrying the most interview work"
            description="The recruiter can use this to avoid overloading the same interviewers across multiple roles."
          >
            <div className="space-y-3">
              {interviewerLoad.map((person) => (
                <div
                  key={person.id}
                  className="flex items-center justify-between rounded-[24px] border border-border px-4 py-4"
                >
                  <div>
                    <p className="text-base font-medium">{person.name}</p>
                    <p className="text-sm text-muted">{person.title}</p>
                  </div>
                  <StatusBadge tone={person.load > 1 ? "warning" : "neutral"}>
                    {person.load} sessions
                  </StatusBadge>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </section>
    </AppShell>
  );
}
