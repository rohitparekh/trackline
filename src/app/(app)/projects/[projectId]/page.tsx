import type { Metadata } from "next";
import Link from "next/link";
import { TaskFilters } from "@/components/task-filters";
import { TaskList } from "@/components/task-list";
import { AvatarStack } from "@/components/ui/avatar";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { orNotFound } from "@/lib/or-not-found";
import { taskFiltersSchema } from "@/lib/validation";
import { getProject } from "@/server/projects";
import { requireUser } from "@/server/session";
import { listTasks } from "@/server/tasks";

export const metadata: Metadata = { title: "Project" };

export default async function ProjectPage({ params, searchParams }: PageProps<"/projects/[projectId]">) {
  const user = await requireUser();
  const { projectId } = await params;
  const filters = taskFiltersSchema.parse(await searchParams);
  const project = await orNotFound(getProject(user, projectId));
  const tasks = await listTasks(user, projectId, filters);
  const isFiltered = Boolean(filters.q || filters.status || filters.assignee);
  const percent = project.taskCount ? Math.round((project.doneCount / project.taskCount) * 100) : 0;

  return (
    <>
      <div className="space-y-4">
        <Link href="/projects" className="text-sm font-bold text-pine hover:underline">
          ← All projects
        </Link>
        <div className="card space-y-5 p-5 sm:p-7">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 max-w-2xl space-y-2">
              <h1 className="break-words">{project.name}</h1>
              {project.description && <p className="whitespace-pre-line text-muted">{project.description}</p>}
            </div>
            <div className="flex flex-wrap gap-2">
              <ButtonLink href={`/projects/${projectId}/edit`} variant="secondary">
                Edit project
              </ButtonLink>
              <ButtonLink href={`/projects/${projectId}/tasks/new`}>
                <Icon name="plus" />
                Add task
              </ButtonLink>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-line pt-5">
            <AvatarStack names={project.members.map((member) => member.name)} />
            <div className="min-w-48 flex-1 space-y-1">
              <p className="text-sm text-muted">
                {project.doneCount} of {project.taskCount} tasks done ({percent}%)
              </p>
              <progress value={percent} max={100} aria-label="Project progress" className="progress" />
            </div>
          </div>
        </div>
      </div>

      <section aria-labelledby="tasks" className="space-y-4">
        <h2 id="tasks">Tasks</h2>
        {/* The key resets the inputs when the filters in the address change. */}
        <TaskFilters
          key={JSON.stringify(filters)}
          projectId={projectId}
          filters={filters}
          members={project.members}
        />
        {tasks.length > 0 ? (
          <TaskList projectId={projectId} tasks={tasks} />
        ) : isFiltered ? (
          <EmptyState title="No tasks match">Change or clear the filters to see more.</EmptyState>
        ) : (
          <EmptyState title="No tasks yet">Add the first task for this project.</EmptyState>
        )}
      </section>
    </>
  );
}
