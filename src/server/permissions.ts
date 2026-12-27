// Every permission rule in the app lives in this file.
// The functions are pure, so they are easy to read and test.

export type Actor = { id: string; role: "ADMIN" | "MEMBER" };
export type ProjectAccess = { memberIds: string[] };

function isAdmin(actor: Actor) {
  return actor.role === "ADMIN";
}

/** Creating projects, deleting them and choosing their members. */
export function canAdministerProjects(actor: Actor) {
  return isAdmin(actor);
}

/** Viewing a project, editing its details and managing its tasks. */
export function canWorkOnProject(actor: Actor, project: ProjectAccess) {
  return isAdmin(actor) || project.memberIds.includes(actor.id);
}

/** A task can only be given to someone who belongs to the project. */
export function canBeAssigned(userId: string, project: ProjectAccess) {
  return project.memberIds.includes(userId);
}
