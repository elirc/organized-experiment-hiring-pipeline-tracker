import { getCurrentUser } from "@/features/shared/server/current-user";
import {
  getPriorityTone,
  getRoleLabel,
  getStageLabel,
  getWorkspaceSnapshot,
} from "@/features/shared/server/hiring-service";

export async function getJobsPageData() {
  const [currentUser, snapshot] = await Promise.all([
    getCurrentUser(),
    getWorkspaceSnapshot(),
  ]);

  const jobRows = snapshot.jobs.map((job) => {
    const applications = snapshot.applicationRecords.filter(
      (record) => record.job.id === job.id,
    );

    return {
      id: job.id,
      title: job.title,
      team: job.team,
      location: job.location,
      priority: job.priority,
      priorityTone: getPriorityTone(job.priority),
      headcount: job.headcount,
      activeApplications: applications.length,
      openStages: [...new Set(applications.map((record) => record.application.stage))].map(
        (stage) => getStageLabel(stage),
      ),
      bottleneck:
        applications[0]?.application.nextStep ?? "No active applications yet.",
    };
  });

  const highlightedJob = snapshot.jobs[0];

  return {
    currentUser: {
      name: currentUser.name,
      roleLabel: getRoleLabel(currentUser.role),
      focus: "Recruiters use this page to balance open requisitions, stage templates, and bottlenecks.",
    },
    summary: [
      {
        label: "Open requisitions",
        value: snapshot.jobs.filter((job) => job.status === "open").length,
      },
      {
        label: "Total headcount",
        value: snapshot.jobs.reduce((sum, job) => sum + job.headcount, 0),
      },
      {
        label: "Urgent roles",
        value: snapshot.jobs.filter((job) => job.priority === "urgent").length,
      },
    ],
    highlightedJob: {
      title: highlightedJob.title,
      team: highlightedJob.team,
      stages: highlightedJob.stageTemplate.map((stage) => getStageLabel(stage)),
    },
    jobRows,
  };
}
