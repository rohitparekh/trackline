import type { Metadata } from "next";
import { createTaskAction } from "@/app/(app)/projects/actions";
import { TaskForm } from "@/components/task-form";
import { orNotFound } from "@/lib/or-not-found";
import { getProject } from "@/server/projects";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Add task" };

export default async function NewTaskPage({ params }: PageProps<"/projects/[projectId]/tasks/new">) {
  const user = await requireUser();
  const { projectId } = await params;
  const project = await orNotFound(getProject(user, projectId));

  return (
    <div className="max-w-2xl space-y-8">
      <div className="space-y-2">
        <h1>Add task</h1>
        <p className="text-muted">{project.name}</p>
      </div>
      <TaskForm
        action={createTaskAction.bind(null, projectId)}
        submitLabel="Add task"
        members={project.members}
      />
    </div>
  );
}
