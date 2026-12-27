"use client";

import { ActionForm } from "@/components/action-form";
import { Field } from "@/components/ui/field";
import type { FormState } from "@/lib/form-state";
import { statusLabels, taskStatuses } from "@/lib/validation";

type TaskFormProps = {
  action: (previous: FormState, form: FormData) => Promise<FormState>;
  submitLabel: string;
  members: { id: string; name: string }[];
  task?: { title: string; description: string; status: string; dueDate: string; assigneeId: string | null };
};

export function TaskForm({ action, submitLabel, members, task }: TaskFormProps) {
  return (
    <ActionForm action={action} submitLabel={submitLabel}>
      {(errors) => (
        <>
          <Field label="Title" name="title" errors={errors.title}>
            {(props) => <input {...props} defaultValue={task?.title} maxLength={150} required />}
          </Field>
          <Field label="Description" name="description" errors={errors.description}>
            {(props) => <textarea {...props} defaultValue={task?.description} rows={4} />}
          </Field>
          <div className="grid gap-5 sm:grid-cols-3">
            <Field label="Status" name="status" errors={errors.status}>
              {(props) => (
                <select {...props} defaultValue={task?.status}>
                  {taskStatuses.map((status) => (
                    <option key={status} value={status}>
                      {statusLabels[status]}
                    </option>
                  ))}
                </select>
              )}
            </Field>
            <Field label="Due date" name="dueDate" errors={errors.dueDate}>
              {(props) => <input {...props} type="date" defaultValue={task?.dueDate} />}
            </Field>
            <Field label="Assignee" name="assigneeId" errors={errors.assigneeId}>
              {(props) => (
                <select {...props} defaultValue={task?.assigneeId ?? ""}>
                  <option value="">Unassigned</option>
                  {members.map((member) => (
                    <option key={member.id} value={member.id}>
                      {member.name}
                    </option>
                  ))}
                </select>
              )}
            </Field>
          </div>
        </>
      )}
    </ActionForm>
  );
}
