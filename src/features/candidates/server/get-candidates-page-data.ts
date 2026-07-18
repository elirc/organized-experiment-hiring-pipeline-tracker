import { formatDateTime, formatScore } from "@/features/shared/lib/formatters";
import { getCurrentUser } from "@/features/shared/server/current-user";
import {
  getPriorityTone,
  getRoleLabel,
  getStageLabel,
  getWorkspaceSnapshot,
} from "@/features/shared/server/hiring-service";

export async function getCandidatesPageData() {
  const [currentUser, snapshot] = await Promise.all([
    getCurrentUser(),
    getWorkspaceSnapshot(),
  ]);

  return {
    currentUser: {
      name: currentUser.name,
      roleLabel: getRoleLabel(currentUser.role),
      focus: "Applications are the workflow record, so this page centers each candidate-job pairing instead of a single global status.",
    },
    summary: [
      {
        label: "Applications in motion",
        value: snapshot.applicationRecords.length,
      },
      {
        label: "Offer-ready candidates",
        value: snapshot.applicationRecords.filter(
          (record) =>
            record.application.stage === "decision" ||
            record.application.stage === "offer",
        ).length,
      },
      {
        label: "Assignments attached",
        value: snapshot.applicationRecords.filter(
          (record) => record.assignments.length > 0,
        ).length,
      },
    ],
    applications: snapshot.applicationRecords.map((record) => ({
      id: record.application.id,
      candidate: record.candidate.name,
      role: record.job.title,
      source: record.application.source,
      score: formatScore(record.application.score),
      priority: record.application.priority,
      priorityTone: getPriorityTone(record.application.priority),
      stage: getStageLabel(record.application.stage),
      nextStep: record.application.nextStep,
      dueAt: formatDateTime(record.application.nextStepDueAt),
      summary: record.candidate.summary,
      tags: record.candidate.tags,
      assignment:
        record.assignments[0]?.summary ?? "No assignment attached to this application.",
    })),
  };
}
