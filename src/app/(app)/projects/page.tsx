import type { Metadata } from "next";
import { ProjectCard } from "@/components/project-card";
import { ButtonLink } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { Icon } from "@/components/ui/icon";
import { canAdministerProjects } from "@/server/permissions";
import { listProjects } from "@/server/projects";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const user = await requireUser();
  const projects = await listProjects(user);
  const isAdmin = canAdministerProjects(user);

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h1>Projects</h1>
          <p className="text-muted">
            {projects.length} {projects.length === 1 ? "project" : "projects"} you can work on
          </p>
        </div>
        {isAdmin && (
          <ButtonLink href="/projects/new">
            <Icon name="plus" />
            New project
          </ButtonLink>
        )}
      </div>
      {projects.length === 0 ? (
        <EmptyState title="No projects yet">
          {isAdmin ? "Create the first one to start adding tasks." : "Ask an admin to assign you to a project."}
        </EmptyState>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      )}
    </>
  );
}
