import { Button, ButtonLink } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { statusLabels, taskStatuses, type TaskFilters as Filters } from "@/lib/validation";

type TaskFiltersProps = {
  projectId: string;
  filters: Filters;
  members: { id: string; name: string }[];
};

/** A plain GET form, so filtered lists can be bookmarked and shared. */
export function TaskFilters({ projectId, filters, members }: TaskFiltersProps) {
  return (
    <form
      role="search"
      aria-label="Tasks"
      className="card grid items-end gap-3 p-4 sm:grid-cols-2 xl:grid-cols-[2fr_1fr_1fr_auto]"
    >
      <Field label="Search" name="q">
        {(props) => <input {...props} type="search" defaultValue={filters.q} placeholder="Task title" />}
      </Field>
      <Field label="Status" name="status">
        {(props) => (
          <select {...props} defaultValue={filters.status ?? ""}>
            <option value="">Any status</option>
            {taskStatuses.map((status) => (
              <option key={status} value={status}>
                {statusLabels[status]}
              </option>
            ))}
          </select>
        )}
      </Field>
      <Field label="Assignee" name="assignee">
        {(props) => (
          <select {...props} defaultValue={filters.assignee ?? ""}>
            <option value="">Anyone</option>
            <option value="unassigned">Unassigned</option>
            {members.map((member) => (
              <option key={member.id} value={member.id}>
                {member.name}
              </option>
            ))}
          </select>
        )}
      </Field>
      <div className="flex gap-2">
        <Button type="submit">Filter</Button>
        <ButtonLink href={`/projects/${projectId}`} variant="secondary">
          Clear
        </ButtonLink>
      </div>
    </form>
  );
}
