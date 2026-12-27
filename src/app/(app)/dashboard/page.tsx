import type { Metadata } from "next";
import Link from "next/link";
import { ProjectCard } from "@/components/project-card";
import { StatusTrack } from "@/components/status-track";
import { Avatar } from "@/components/ui/avatar";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { formatDate } from "@/lib/dates";
import { getDashboard } from "@/server/dashboard";
import { listProjects } from "@/server/projects";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const user = await requireUser();
  const [{ counts, overdue }, projects] = await Promise.all([getDashboard(user), listProjects(user)]);
  const total = counts.TODO + counts.IN_PROGRESS + counts.DONE;

  const heading = (
    <div className="space-y-1">
      <h1>Dashboard</h1>
      <p className="text-muted">Hello {user.name.split(" ")[0]}, here is where your work stands.</p>
    </div>
  );

  if (total === 0) {
    return (
      <>
        {heading}
        <EmptyState title="No tasks yet">
          {user.role === "ADMIN"
            ? "Create a project and add its first task to see progress here."
            : "Tasks appear here once an admin assigns you to a project."}
        </EmptyState>
      </>
    );
  }

  return (
    <>
      {heading}
      <section aria-labelledby="progress" className="space-y-3">
        <h2 id="progress" className="sr-only">
          Tasks by status
        </h2>
        <StatusTrack counts={counts} overdueCount={overdue.length} />
      </section>

      <section aria-labelledby="overdue" className="space-y-3">
        <h2 id="overdue">Overdue ({overdue.length})</h2>
        {overdue.length === 0 ? (
          <p className="card p-5 text-muted">Nothing is late.</p>
        ) : (
          <ul className="card divide-y divide-line overflow-hidden">
            {overdue.map((task) => (
              <li
                key={task.id}
                className="flex flex-wrap items-center gap-x-4 gap-y-2 border-l-4 border-l-danger px-4 py-3"
              >
                <Avatar name={task.assignee?.name ?? "?"} />
                <div className="min-w-0 flex-1 basis-48">
                  <Link
                    href={`/projects/${task.project.id}/tasks/${task.id}/edit`}
                    className="font-bold break-words underline-offset-4 hover:underline"
                  >
                    {task.title}
                  </Link>
                  <p className="text-sm text-muted">
                    {task.project.name}, {task.assignee?.name ?? "unassigned"}
                  </p>
                </div>
                {task.dueDate && (
                  <p className="rounded-full bg-danger-soft px-3 py-1 font-mono text-sm font-medium text-danger">
                    Due {formatDate(task.dueDate)}
                  </p>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section aria-labelledby="recent" className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 id="recent">Recent projects</h2>
          <Link href="/projects" className="flex min-h-11 items-center gap-1 font-bold text-pine hover:underline">
            View all
            <Icon name="arrow" className="size-4" />
          </Link>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.slice(0, 3).map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      </section>
    </>
  );
}
