import { cache } from "react";

import { getHiringDataset } from "@/features/shared/server/hiring-repository";
import type { StatusBadgeTone } from "@/features/shared/components/status-badge";
import type {
  ActivityEvent,
  Application,
  ApplicationStage,
  Assignment,
  Candidate,
  HiringDecision,
  InterviewSession,
  JobPosting,
  Note,
  Priority,
  User,
} from "@/features/shared/types/hiring";

export type ApplicationRecord = {
  application: Application;
  candidate: Candidate;
  job: JobPosting;
  recruiter: User;
  hiringManager: User;
  interviews: InterviewSession[];
  assignments: Assignment[];
  notes: Note[];
  decision?: HiringDecision;
  activity: ActivityEvent[];
};

export type WorkspaceSnapshot = {
  users: User[];
  jobs: JobPosting[];
  applicationRecords: ApplicationRecord[];
};

export const getWorkspaceSnapshot = cache(async (): Promise<WorkspaceSnapshot> => {
  const dataset = await getHiringDataset();

  const userMap = new Map(dataset.users.map((user) => [user.id, user]));
  const candidateMap = new Map(
    dataset.candidates.map((candidate) => [candidate.id, candidate]),
  );
  const jobMap = new Map(dataset.jobs.map((job) => [job.id, job]));

  const applicationRecords = dataset.applications.map((application) => {
    const candidate = candidateMap.get(application.candidateId);
    const job = jobMap.get(application.jobId);
    const recruiter = userMap.get(application.recruiterId);
    const hiringManager = userMap.get(application.hiringManagerId);

    if (!candidate || !job || !recruiter || !hiringManager) {
      throw new Error(`Application ${application.id} has an invalid relationship.`);
    }

    return {
      application,
      candidate,
      job,
      recruiter,
      hiringManager,
      interviews: dataset.interviews.filter(
        (interview) => interview.applicationId === application.id,
      ),
      assignments: dataset.assignments.filter(
        (assignment) => assignment.applicationId === application.id,
      ),
      notes: dataset.notes.filter((note) => note.applicationId === application.id),
      decision: dataset.decisions.find(
        (decision) => decision.applicationId === application.id,
      ),
      activity: dataset.activity
        .filter((event) => event.applicationId === application.id)
        .sort((left, right) => right.createdAt.localeCompare(left.createdAt)),
    };
  });

  return {
    users: dataset.users,
    jobs: dataset.jobs,
    applicationRecords: applicationRecords.sort((left, right) =>
      right.application.updatedAt.localeCompare(left.application.updatedAt),
    ),
  };
});

const stageLabels: Record<ApplicationStage, string> = {
  applied: "Applied",
  recruiter_screen: "Recruiter screen",
  hiring_manager_review: "Hiring manager review",
  take_home: "Take-home",
  panel_interview: "Panel interview",
  reference_check: "Reference check",
  decision: "Decision",
  offer: "Offer",
  closed: "Closed",
};

export function getStageLabel(stage: ApplicationStage) {
  return stageLabels[stage];
}

export function getRoleLabel(role: User["role"]) {
  switch (role) {
    case "admin":
      return "Admin";
    case "recruiter":
      return "Recruiter";
    case "hiring_manager":
      return "Hiring manager";
    case "interviewer":
      return "Interviewer";
    case "coordinator":
      return "Coordinator";
  }
}

export function getPriorityTone(priority: Priority): StatusBadgeTone {
  switch (priority) {
    case "urgent":
      return "danger";
    case "high":
      return "warning";
    case "medium":
      return "accent";
    case "low":
      return "neutral";
  }
}
