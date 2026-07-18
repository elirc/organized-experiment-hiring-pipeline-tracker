import { formatDateTime } from "@/features/shared/lib/formatters";
import { getCurrentUser } from "@/features/shared/server/current-user";
import {
  getRoleLabel,
  getWorkspaceSnapshot,
} from "@/features/shared/server/hiring-service";
import { canViewNote } from "@/features/shared/server/permissions";

export async function getNotesPageData() {
  const [currentUser, snapshot] = await Promise.all([
    getCurrentUser(),
    getWorkspaceSnapshot(),
  ]);

  const visibleNotes = snapshot.applicationRecords.flatMap((record) =>
    record.notes
      .filter((note) =>
        canViewNote({
          note,
          application: record.application,
          currentUser,
          interviewerIds: record.interviews.flatMap(
            (interview) => interview.interviewerIds,
          ),
        }),
      )
      .map((note) => ({
        id: note.id,
        createdAt: formatDateTime(note.createdAt),
        category: note.category,
        visibility: note.visibility,
        content: note.content,
        candidate: record.candidate.name,
        role: record.job.title,
      })),
  );

  const hiddenCount =
    snapshot.applicationRecords.reduce((sum, record) => sum + record.notes.length, 0) -
    visibleNotes.length;

  return {
    currentUser: {
      name: currentUser.name,
      roleLabel: getRoleLabel(currentUser.role),
      focus: "This page demonstrates server-side note filtering, which is where a junior engineer often underestimates permissions complexity.",
    },
    hiddenCount,
    visibleNotes,
  };
}
