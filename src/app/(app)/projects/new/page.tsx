import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { createProjectAction } from "@/app/(app)/projects/actions";
import { ProjectForm } from "@/components/project-form";
import { canAdministerProjects } from "@/server/permissions";
import { listUsers } from "@/server/projects";
import { requireUser } from "@/server/session";

export const metadata: Metadata = { title: "New project" };

export default async function NewProjectPage() {
  const user = await requireUser();
  if (!canAdministerProjects(user)) notFound();

  return (
    <div className="max-w-2xl space-y-8">
      <h1>New project</h1>
      <ProjectForm action={createProjectAction} submitLabel="Create project" people={await listUsers(user)} />
    </div>
  );
}
