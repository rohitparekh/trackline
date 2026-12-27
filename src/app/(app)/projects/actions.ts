"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { FormState } from "@/lib/form-state";
import { projectSchema, taskSchema, taskStatusSchema } from "@/lib/validation";
import * as projects from "@/server/projects";
import { runAction } from "@/server/run-action";
import { requireUser } from "@/server/session";
import * as tasks from "@/server/tasks";

// Actions only read the form, validate it and call the server functions.
// The permission checks are in src/server, next to the database queries.

function parseProject(form: FormData) {
  return projectSchema.parse({
    name: form.get("name"),
    description: form.get("description"),
    memberIds: form.getAll("memberIds"),
  });
}

function parseTask(form: FormData) {
  return taskSchema.parse({
    title: form.get("title"),
    description: form.get("description"),
    status: form.get("status"),
    dueDate: form.get("dueDate"),
    assigneeId: form.get("assigneeId"),
  });
}

export async function createProjectAction(_previous: FormState, form: FormData): Promise<FormState> {
  const user = await requireUser();
  return runAction(async () => {
    const project = await projects.createProject(user, parseProject(form));
    redirect(`/projects/${project.id}`);
  });
}

export async function updateProjectAction(
  projectId: string,
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  const user = await requireUser();
  return runAction(async () => {
    await projects.updateProject(user, projectId, parseProject(form));
    redirect(`/projects/${projectId}`);
  });
}

export async function deleteProjectAction(projectId: string): Promise<FormState> {
  const user = await requireUser();
  return runAction(async () => {
    await projects.deleteProject(user, projectId);
    redirect("/projects");
  });
}

export async function createTaskAction(
  projectId: string,
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  const user = await requireUser();
  return runAction(async () => {
    await tasks.createTask(user, projectId, parseTask(form));
    redirect(`/projects/${projectId}`);
  });
}

export async function updateTaskAction(
  projectId: string,
  taskId: string,
  _previous: FormState,
  form: FormData,
): Promise<FormState> {
  const user = await requireUser();
  return runAction(async () => {
    await tasks.updateTask(user, projectId, taskId, parseTask(form));
    redirect(`/projects/${projectId}`);
  });
}

export async function setTaskStatusAction(
  projectId: string,
  taskId: string,
  status: string,
): Promise<FormState> {
  const user = await requireUser();
  return runAction(async () => {
    await tasks.setTaskStatus(user, projectId, taskId, taskStatusSchema.parse(status));
    revalidatePath(`/projects/${projectId}`);
  });
}

export async function deleteTaskAction(projectId: string, taskId: string): Promise<FormState> {
  const user = await requireUser();
  return runAction(async () => {
    await tasks.deleteTask(user, projectId, taskId);
    redirect(`/projects/${projectId}`);
  });
}
