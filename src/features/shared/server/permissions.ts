import type {
  AppRole,
  Application,
  Note,
  User,
} from "@/features/shared/types/hiring";

function isLeadershipRole(role: AppRole) {
  return role === "admin" || role === "recruiter" || role === "coordinator";
}

export function canViewCompensation(currentUser: User) {
  return (
    currentUser.role === "admin" ||
    currentUser.role === "recruiter" ||
    currentUser.role === "hiring_manager"
  );
}

export function canViewNote(params: {
  note: Note;
  application: Application;
  currentUser: User;
  interviewerIds: string[];
}) {
  const { note, application, currentUser, interviewerIds } = params;

  if (currentUser.role === "admin" || note.authorId === currentUser.id) {
    return true;
  }

  if (note.visibility === "private") {
    return false;
  }

  if (note.visibility === "hiring_team") {
    return (
      isLeadershipRole(currentUser.role) ||
      currentUser.id === application.recruiterId ||
      currentUser.id === application.hiringManagerId
    );
  }

  return (
    interviewerIds.includes(currentUser.id) ||
    currentUser.id === application.recruiterId ||
    currentUser.id === application.hiringManagerId ||
    isLeadershipRole(currentUser.role)
  );
}
