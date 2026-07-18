import type { getNotesPageData } from "@/features/notes/server/get-notes-page-data";
import { AppShell } from "@/features/shared/components/app-shell";
import { SectionCard } from "@/features/shared/components/section-card";
import { StatusBadge } from "@/features/shared/components/status-badge";

type NotesScreenProps = Awaited<ReturnType<typeof getNotesPageData>>;

export function NotesScreen({
  currentUser,
  hiddenCount,
  visibleNotes,
}: NotesScreenProps) {
  return (
    <AppShell
      eyebrow="Notes"
      title="See the note timeline the current role is allowed to read."
      description="The point of this screen is less the UI and more the file interaction: route page -> feature mapper -> permission policy -> shared dataset."
      activeNav="notes"
      currentUser={currentUser}
    >
      <section className="grid gap-4 lg:grid-cols-[0.82fr_1.18fr]">
        <SectionCard
          eyebrow="Visibility model"
          title="Why note filtering belongs on the server"
          description="Private and panel-only notes are easy places for accidental data leaks if visibility is enforced only in the UI."
        >
          <div className="space-y-3">
            <div className="rounded-[24px] border border-border px-4 py-4">
              <p className="font-medium">Private notes</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Visible only to the author and admins.
              </p>
            </div>
            <div className="rounded-[24px] border border-border px-4 py-4">
              <p className="font-medium">Hiring-team notes</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Visible to recruiters, hiring managers, coordinators, and admins on the workflow.
              </p>
            </div>
            <div className="rounded-[24px] border border-border px-4 py-4">
              <p className="font-medium">Interview-panel notes</p>
              <p className="mt-2 text-sm leading-6 text-muted">
                Visible to the panel plus leadership roles that are already in the workflow.
              </p>
            </div>
            <div className="rounded-[24px] bg-surface-strong px-4 py-4 text-white">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/60">
                Hidden from this user
              </p>
              <p className="mt-3 text-4xl font-semibold">{hiddenCount}</p>
            </div>
          </div>
        </SectionCard>

        <SectionCard
          eyebrow="Visible notes"
          title="Filtered note feed for the current user"
          description="A new dev should trace these cards back to the permission policy before assuming the UI is the security boundary."
        >
          <div className="space-y-3">
            {visibleNotes.map((note) => (
              <article
                key={note.id}
                className="rounded-[24px] border border-border px-4 py-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-base font-medium">{note.candidate}</p>
                    <p className="text-sm text-muted">{note.role}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <StatusBadge tone="accent">{note.category}</StatusBadge>
                    <StatusBadge tone="neutral">{note.visibility}</StatusBadge>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-foreground/80">
                  {note.content}
                </p>
                <p className="mt-3 font-mono text-xs uppercase tracking-[0.18em] text-muted">
                  {note.createdAt}
                </p>
              </article>
            ))}
          </div>
        </SectionCard>
      </section>
    </AppShell>
  );
}
