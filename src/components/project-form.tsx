"use client";

import { ActionForm } from "@/components/action-form";
import { Field } from "@/components/ui/field";
import type { FormState } from "@/lib/form-state";

type ProjectFormProps = {
  action: (previous: FormState, form: FormData) => Promise<FormState>;
  submitLabel: string;
  project?: { name: string; description: string; memberIds: string[] };
  /** Only passed for admins, who choose the members. */
  people?: { id: string; name: string; email: string }[];
};

export function ProjectForm({ action, submitLabel, project, people }: ProjectFormProps) {
  return (
    <ActionForm action={action} submitLabel={submitLabel}>
      {(errors) => (
        <>
          <Field label="Project name" name="name" errors={errors.name}>
            {(props) => <input {...props} defaultValue={project?.name} maxLength={100} required />}
          </Field>
          <Field label="Description" name="description" errors={errors.description}>
            {(props) => <textarea {...props} defaultValue={project?.description} rows={4} />}
          </Field>
          {people && (
            <fieldset className="space-y-2">
              <legend className="font-bold">Members</legend>
              <p className="text-sm text-muted">
                Members can open this project. Removing someone also unassigns their tasks.
              </p>
              {people.map((person) => (
                <label key={person.id} className="flex min-h-11 items-center gap-3">
                  <input
                    type="checkbox"
                    name="memberIds"
                    value={person.id}
                    defaultChecked={project?.memberIds.includes(person.id)}
                    className="size-5 accent-pine"
                  />
                  <span>
                    {person.name} <span className="text-muted">({person.email})</span>
                  </span>
                </label>
              ))}
            </fieldset>
          )}
        </>
      )}
    </ActionForm>
  );
}
