export type AppRole =
  | "admin"
  | "recruiter"
  | "hiring_manager"
  | "interviewer"
  | "coordinator";

export type JobStatus = "draft" | "open" | "on_hold" | "closed";

export type ApplicationStage =
  | "applied"
  | "recruiter_screen"
  | "hiring_manager_review"
  | "take_home"
  | "panel_interview"
  | "reference_check"
  | "decision"
  | "offer"
  | "closed";

export type ApplicationStatus =
  | "active"
  | "paused"
  | "withdrawn"
  | "rejected"
  | "hired";

export type Priority = "low" | "medium" | "high" | "urgent";

export type InterviewStatus = "scheduled" | "completed" | "rescheduled";

export type FeedbackStatus = "not_started" | "submitted" | "overdue";

export type NoteVisibility = "private" | "hiring_team" | "interview_panel";

export type NoteCategory =
  | "screening"
  | "interview"
  | "assignment"
  | "decision"
  | "coordination";

export type AssignmentStatus =
  | "not_started"
  | "in_progress"
  | "submitted"
  | "reviewed";

export type DecisionStatus =
  | "none"
  | "under_review"
  | "approval_pending"
  | "offer_sent"
  | "accepted";

export type ActivityKind =
  | "stage_changed"
  | "note_added"
  | "interview_scheduled"
  | "feedback_requested"
  | "decision_requested"
  | "offer_prepared"
  | "assignment_submitted";

export type User = {
  id: string;
  name: string;
  role: AppRole;
  title: string;
  team: string;
};

export type JobPosting = {
  id: string;
  title: string;
  team: string;
  location: string;
  status: JobStatus;
  priority: Priority;
  headcount: number;
  recruiterId: string;
  hiringManagerId: string;
  stageTemplate: ApplicationStage[];
};

export type Candidate = {
  id: string;
  name: string;
  email: string;
  location: string;
  summary: string;
  tags: string[];
};

export type Application = {
  id: string;
  candidateId: string;
  jobId: string;
  stage: ApplicationStage;
  status: ApplicationStatus;
  priority: Priority;
  recruiterId: string;
  hiringManagerId: string;
  source: string;
  score: number;
  nextStep: string;
  nextStepDueAt: string;
  updatedAt: string;
};

export type InterviewSession = {
  id: string;
  applicationId: string;
  title: string;
  scheduledAt: string;
  durationMinutes: number;
  status: InterviewStatus;
  feedbackStatus: FeedbackStatus;
  interviewerIds: string[];
};

export type Assignment = {
  id: string;
  applicationId: string;
  title: string;
  status: AssignmentStatus;
  dueAt: string;
  submittedAt?: string;
  reviewerIds: string[];
  summary: string;
};

export type Note = {
  id: string;
  applicationId: string;
  authorId: string;
  visibility: NoteVisibility;
  category: NoteCategory;
  createdAt: string;
  content: string;
};

export type HiringDecision = {
  id: string;
  applicationId: string;
  status: DecisionStatus;
  recommendation: "hold" | "reject" | "offer";
  ownerId: string;
  compensationBand?: string;
  updatedAt: string;
  summary: string;
};

export type ActivityEvent = {
  id: string;
  applicationId: string;
  actorId: string;
  kind: ActivityKind;
  createdAt: string;
  title: string;
  detail: string;
};

export type HiringDataset = {
  users: User[];
  jobs: JobPosting[];
  candidates: Candidate[];
  applications: Application[];
  interviews: InterviewSession[];
  assignments: Assignment[];
  notes: Note[];
  decisions: HiringDecision[];
  activity: ActivityEvent[];
};
