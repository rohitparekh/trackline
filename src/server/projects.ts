import type { ProjectInput } from "@/lib/validation";
import { db } from "@/server/db";
import { ForbiddenError, NotFoundError, UserFacingError } from "@/server/errors";
import { canAdministerProjects, canWorkOnProject, type Actor } from "@/server/permissions";

/** Prisma filter for the projects a user may see. */
export function visibleProjects(actor: Actor) {
  return canAdministerProjects(actor) ? {} : { members: { some: { userId: actor.id } } };
}

export async function listProjects(actor: Actor) {
  const projects = await db.project.findMany({
    where: visibleProjects(actor),
    orderBy: { createdAt: "desc" },
    include: {
      tasks: { select: { status: true } },
      members: { orderBy: { user: { name: "asc" } }, select: { user: { select: { name: true } } } },
    },
  });

  return projects.map((project) => ({
    id: project.id,
    name: project.name,
    description: project.description,
    memberNames: project.members.map((member) => member.user.name),
    taskCount: project.tasks.length,
    doneCount: project.tasks.filter((task) => task.status === "DONE").length,
  }));
}

/** Loads a project, or throws if it is missing or hidden from this user. */
export async function getProject(actor: Actor, projectId: string) {
  const project = await db.project.findUnique({
    where: { id: projectId },
    include: {
      members: {
        orderBy: { user: { name: "asc" } },
        select: { user: { select: { id: true, name: true, email: true } } },
      },
      tasks: { select: { status: true } },
    },
  });
  if (!project) throw new NotFoundError("Project");

  const members = project.members.map((member) => member.user);
  const memberIds = members.map((member) => member.id);
  if (!canWorkOnProject(actor, { memberIds })) throw new NotFoundError("Project");

  return {
    id: project.id,
    name: project.name,
    description: project.description,
    members,
    memberIds,
    taskCount: project.tasks.length,
    doneCount: project.tasks.filter((task) => task.status === "DONE").length,
  };
}

export async function createProject(actor: Actor, input: ProjectInput) {
  if (!canAdministerProjects(actor)) throw new ForbiddenError();
  await assertUsersExist(input.memberIds);

  return db.project.create({
    data: {
      name: input.name,
      description: input.description,
      createdById: actor.id,
      members: { create: input.memberIds.map((userId) => ({ userId })) },
    },
  });
}

export async function updateProject(actor: Actor, projectId: string, input: ProjectInput) {
  await getProject(actor, projectId);
  const details = { name: input.name, description: input.description };

  // Members may edit the details, but only admins choose who is assigned.
  if (!canAdministerProjects(actor)) {
    await db.project.update({ where: { id: projectId }, data: details });
    return;
  }

  await assertUsersExist(input.memberIds);
  await db.$transaction([
    db.project.update({ where: { id: projectId }, data: details }),
    db.projectMember.deleteMany({ where: { projectId, userId: { notIn: input.memberIds } } }),
    db.projectMember.createMany({
      data: input.memberIds.map((userId) => ({ projectId, userId })),
      skipDuplicates: true,
    }),
    // People removed from the project should not keep its tasks.
    db.task.updateMany({
      where: { projectId, assigneeId: { notIn: input.memberIds } },
      data: { assigneeId: null },
    }),
  ]);
}

export async function deleteProject(actor: Actor, projectId: string) {
  if (!canAdministerProjects(actor)) throw new ForbiddenError();
  const { count } = await db.project.deleteMany({ where: { id: projectId } });
  if (count === 0) throw new NotFoundError("Project");
}

/** People an admin can assign to a project. */
export async function listUsers(actor: Actor) {
  if (!canAdministerProjects(actor)) throw new ForbiddenError();
  return db.user.findMany({ orderBy: { name: "asc" }, select: { id: true, name: true, email: true } });
}

async function assertUsersExist(userIds: string[]) {
  const found = await db.user.count({ where: { id: { in: userIds } } });
  if (found !== userIds.length) throw new UserFacingError("One of the selected people no longer exists.");
}
