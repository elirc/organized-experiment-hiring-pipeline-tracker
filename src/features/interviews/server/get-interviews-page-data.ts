import { formatDateTime } from "@/features/shared/lib/formatters";
import { getCurrentUser } from "@/features/shared/server/current-user";
import {
  getRoleLabel,
  getStageLabel,
  getWorkspaceSnapshot,
} from "@/features/shared/server/hiring-service";

export async function getInterviewsPageData() {
  const [currentUser, snapshot] = await Promise.all([
    getCurrentUser(),
    getWorkspaceSnapshot(),
  ]);

  const schedule = snapshot.applicationRecords
    .flatMap((record) =>
      record.interviews.map((interview) => ({
        id: interview.id,
        title: interview.title,
        scheduledAt: formatDateTime(interview.scheduledAt),
        status: interview.status,
        feedbackStatus: interview.feedbackStatus,
        candidate: record.candidate.name,
        role: record.job.title,
        stage: getStageLabel(record.application.stage),
      })),
    )
    .sort((left, right) => left.scheduledAt.localeCompare(right.scheduledAt));

  const interviewerLoad = snapshot.users
    .filter((user) => user.role === "interviewer" || user.role === "hiring_manager")
    .map((user) => ({
      id: user.id,
      name: user.name,
      title: user.title,
      load: snapshot.applicationRecords
        .flatMap((record) => record.interviews)
        .filter((interview) => interview.interviewerIds.includes(user.id)).length,
    }))
    .sort((left, right) => right.load - left.load);

  return {
    currentUser: {
      name: currentUser.name,
      roleLabel: getRoleLabel(currentUser.role),
      focus: "Scheduling is a coordination-heavy workflow, so this page groups interviews, interviewer load, and feedback risk together.",
    },
    overdueFeedback: schedule.filter(
      (item) => item.feedbackStatus === "overdue",
    ).length,
    schedule,
    interviewerLoad,
  };
}
