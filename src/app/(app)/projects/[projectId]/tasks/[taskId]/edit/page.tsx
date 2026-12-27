import type { Metadata } from "next";
import { deleteTaskAction, updateTaskAction } from "@/app/(app)/projects/actions";
import { DeleteButton } from "@/components/delete-button";
import { TaskForm } from "@/components/task-form";
import { toDateInputValue } from "@/lib/dates";
import { orNotFound } from "@/lib/or-not-found";
import { getProject } from "@/server/projects";
import { requireUser } from "@/server/session";
import { getTask } from "@/server/tasks";

export const metadata: Metadata = { title: "Edit task" };

export default async function EditTaskPage({
  params,
}: PageProps<"/projects/[projectId]/tasks/[taskId]/edit">) {
  const user = await requireUser();
  const { projectId, taskId } = await params;
  const project = await orNotFound(getProject(user, projectId));
  const task = await orNotFound(getTask(user, projectId, taskId));

  return (
    <div className="max-w-2xl space-y-8">
      <div className="space-y-2">
        <h1>Edit task</h1>
        <p className="text-muted">{project.name}</p>
      </div>
      <TaskForm
        action={updateTaskAction.bind(null, projectId, taskId)}
        submitLabel="Save changes"
        members={project.members}
        task={{
          title: task.title,
          description: task.description,
          status: task.status,
          dueDate: toDateInputValue(task.dueDate),
          assigneeId: task.assigneeId,
        }}
      />
      <DeleteButton
        label="Delete task"
        question={`Delete "${task.title}"?`}
        action={deleteTaskAction.bind(null, projectId, taskId)}
      />
    </div>
  );
}
