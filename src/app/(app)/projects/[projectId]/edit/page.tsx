import type { Metadata } from "next";
import { deleteProjectAction, updateProjectAction } from "@/app/(app)/projects/actions";
import { DeleteButton } from "@/components/delete-button";
import { ProjectForm } from "@/components/project-form";
import { orNotFound } from "@/lib/or-not-found";
import { canAdministerProjects } from "@/server/permissions";
import { getProject, listUsers } from "@/server/projects";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "Edit project" };

export default async function EditProjectPage({ params }: PageProps<"/projects/[projectId]/edit">) {
  const user = await requireUser();
  const { projectId } = await params;
  const project = await orNotFound(getProject(user, projectId));
  const isAdmin = canAdministerProjects(user);

  return (
    <div className="max-w-2xl space-y-8">
      <h1>Edit project</h1>
      <ProjectForm
        action={updateProjectAction.bind(null, projectId)}
        submitLabel="Save changes"
        project={project}
        people={isAdmin ? await listUsers(user) : undefined}
      />
      {isAdmin && (
        <section aria-labelledby="delete" className="space-y-3 border-t border-line pt-8">
          <h2 id="delete">Delete project</h2>
          <p className="text-muted">This also deletes its tasks and cannot be undone.</p>
          <DeleteButton
            label="Delete project"
            question={`Delete "${project.name}" and all of its tasks?`}
            action={deleteProjectAction.bind(null, projectId)}
          />
        </section>
      )}
    </div>
  );
}
