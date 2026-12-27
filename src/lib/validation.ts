import { z } from "zod";

export const MIN_PASSWORD_LENGTH = 8;

export const taskStatuses = ["TODO", "IN_PROGRESS", "DONE"] as const;
export const taskStatusSchema = z.enum(taskStatuses);

export const statusLabels: Record<(typeof taskStatuses)[number], string> = {
  TODO: "To do",
  IN_PROGRESS: "In progress",
  DONE: "Done",
};

export const projectSchema = z.object({
  name: z.string().trim().min(1, "Enter a project name.").max(100, "Use 100 characters or fewer."),
  description: z.string().trim().max(1000, "Use 1,000 characters or fewer."),
  memberIds: z.array(z.string()).transform((ids) => [...new Set(ids)]),
});

export const taskSchema = z.object({
  title: z.string().trim().min(1, "Enter a task title.").max(150, "Use 150 characters or fewer."),
  description: z.string().trim().max(2000, "Use 2,000 characters or fewer."),
  status: taskStatusSchema,
  // Empty form fields arrive as "" and mean "not set".
  dueDate: z.union([
    z.literal("").transform(() => null),
    z.iso.date("Enter a valid date.").transform((day) => new Date(`${day}T00:00:00Z`)),
  ]),
  assigneeId: z.string().transform((id) => id || null),
});

// Filters come from the address bar. Anything invalid is ignored.
export const taskFiltersSchema = z.object({
  q: z.string().trim().max(100).optional().catch(undefined),
  status: taskStatusSchema.optional().catch(undefined),
  assignee: z.string().min(1).optional().catch(undefined),
});

export type ProjectInput = z.infer<typeof projectSchema>;
export type TaskInput = z.infer<typeof taskSchema>;
export type TaskFilters = z.infer<typeof taskFiltersSchema>;
