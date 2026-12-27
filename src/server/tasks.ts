import type { TaskStatus } from "@/generated/prisma/enums";
import type { TaskFilters, TaskInput } from "@/lib/validation";
import { db } from "@/server/db";
import { NotFoundError, UserFacingError } from "@/server/errors";
import { canBeAssigned, type Actor } from "@/server/permissions";
import { getProject } from "@/server/projects";

const withAssignee = { assignee: { select: { id: true, name: true } } };

export async function listTasks(actor: Actor, projectId: string, filters: TaskFilters) {
  await getProject(actor, projectId);

  return db.task.findMany({
    where: {
      projectId,
      status: filters.status,
      assigneeId: filters.assignee === "unassigned" ? null : filters.assignee,
      title: filters.q ? { contains: filters.q, mode: "insensitive" } : undefined,
    },
    orderBy: [{ status: "asc" }, { dueDate: { sort: "asc", nulls: "last" } }, { createdAt: "asc" }],
    include: withAssignee,
  });
}

export async function getTask(actor: Actor, projectId: string, taskId: string) {
  await getProject(actor, projectId);
  const task = await db.task.findFirst({ where: { id: taskId, projectId } });
  if (!task) throw new NotFoundError("Task");
  return task;
}

export async function createTask(actor: Actor, projectId: string, input: TaskInput) {
  await assertAssignable(actor, projectId, input.assigneeId);
  await db.task.create({ data: { ...input, projectId } });
}

export async function updateTask(actor: Actor, projectId: string, taskId: string, input: TaskInput) {
  await assertAssignable(actor, projectId, input.assigneeId);
  const { count } = await db.task.updateMany({ where: { id: taskId, projectId }, data: input });
  if (count === 0) throw new NotFoundError("Task");
}

export async function setTaskStatus(actor: Actor, projectId: string, taskId: string, status: TaskStatus) {
  await getProject(actor, projectId);
  const { count } = await db.task.updateMany({ where: { id: taskId, projectId }, data: { status } });
  if (count === 0) throw new NotFoundError("Task");
}

export async function deleteTask(actor: Actor, projectId: string, taskId: string) {
  await getProject(actor, projectId);
  const { count } = await db.task.deleteMany({ where: { id: taskId, projectId } });
  if (count === 0) throw new NotFoundError("Task");
}

/** Checks access to the project as well as the chosen assignee. */
async function assertAssignable(actor: Actor, projectId: string, assigneeId: string | null) {
  const project = await getProject(actor, projectId);
  if (assigneeId && !canBeAssigned(assigneeId, project)) {
    throw new UserFacingError("Choose an assignee who belongs to this project.");
  }
}
