import { formatDateTime } from "@/features/shared/lib/formatters";
import { getCurrentUser } from "@/features/shared/server/current-user";
import {
  getRoleLabel,
  getStageLabel,
  getWorkspaceSnapshot,
} from "@/features/shared/server/hiring-service";
import { canViewCompensation } from "@/features/shared/server/permissions";

export async function getDecisionsPageData() {
  const [currentUser, snapshot] = await Promise.all([
    getCurrentUser(),
    getWorkspaceSnapshot(),
  ]);

  return {
    currentUser: {
      name: currentUser.name,
      roleLabel: getRoleLabel(currentUser.role),
      focus: "Decision work is sensitive, so this slice teaches both workflow modeling and record-level visibility.",
    },
    canViewCompensation: canViewCompensation(currentUser),
    decisions: snapshot.applicationRecords
      .filter((record) => record.decision)
      .map((record) => ({
        id: record.application.id,
        candidate: record.candidate.name,
        role: record.job.title,
        stage: getStageLabel(record.application.stage),
        status: record.decision!.status,
        recommendation: record.decision!.recommendation,
        compensationBand: record.decision!.compensationBand,
        summary: record.decision!.summary,
        updatedAt: formatDateTime(record.decision!.updatedAt),
      })),
  };
}
