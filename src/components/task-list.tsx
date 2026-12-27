import Link from "next/link";
import { TaskStatusSelect } from "@/components/task-status-select";
import { Avatar } from "@/components/ui/avatar";
import { formatDate, isOverdue } from "@/lib/dates";

type Task = {
  id: string;
  title: string;
  status: string;
  dueDate: Date | null;
  assignee: { name: string } | null;
};

export function TaskList({ projectId, tasks }: { projectId: string; tasks: Task[] }) {
  return (
    <ul className="card divide-y divide-line overflow-hidden">
      {tasks.map((task) => (
        <li key={task.id} className="flex flex-wrap items-center gap-x-4 gap-y-3 px-4 py-3.5 hover:bg-surface/70">
          <Avatar name={task.assignee?.name ?? "?"} />
          <div className="min-w-0 flex-1 basis-48">
            <Link
              href={`/projects/${projectId}/tasks/${task.id}/edit`}
              className={`font-bold break-words underline-offset-4 hover:underline ${task.status === "DONE" ? "text-muted line-through" : ""}`}
            >
              {task.title}
            </Link>
            <p className="text-sm text-muted">{task.assignee?.name ?? "Unassigned"}</p>
          </div>
          <DueDate task={task} />
          <TaskStatusSelect projectId={projectId} taskId={task.id} title={task.title} status={task.status} />
        </li>
      ))}
    </ul>
  );
}

function DueDate({ task }: { task: Task }) {
  if (!task.dueDate) return <p className="font-mono text-sm text-muted">No due date</p>;

  const overdue = isOverdue(task);
  return (
    <p
      className={`rounded-full px-3 py-1 font-mono text-sm ${overdue ? "bg-danger-soft font-medium text-danger" : "bg-surface text-muted"}`}
    >
      {overdue && "Overdue: "}
      <time dateTime={task.dueDate.toISOString().slice(0, 10)}>{formatDate(task.dueDate)}</time>
    </p>
  );
}
