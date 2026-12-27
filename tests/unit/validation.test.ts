import { describe, expect, it } from "vitest";
import { projectSchema, taskFiltersSchema, taskSchema } from "@/lib/validation";

const validTask = { title: "Write copy", description: "", status: "TODO", dueDate: "", assigneeId: "" };

describe("projectSchema", () => {
  it("trims the name and removes repeated members", () => {
    const project = projectSchema.parse({ name: "  Site  ", description: "", memberIds: ["a", "a", "b"] });
    expect(project).toEqual({ name: "Site", description: "", memberIds: ["a", "b"] });
  });

  it("rejects a blank name", () => {
    expect(projectSchema.safeParse({ name: "   ", description: "", memberIds: [] }).success).toBe(false);
  });
});

describe("taskSchema", () => {
  it("turns empty optional fields into null", () => {
    expect(taskSchema.parse(validTask)).toMatchObject({ dueDate: null, assigneeId: null });
  });

  it("reads the due date as a UTC day", () => {
    const task = taskSchema.parse({ ...validTask, dueDate: "2026-03-09" });
    expect(task.dueDate).toEqual(new Date("2026-03-09T00:00:00Z"));
  });

  it.each([
    ["a missing title", { title: "" }],
    ["a title that is too long", { title: "x".repeat(151) }],
    ["an unknown status", { status: "BLOCKED" }],
    ["a date that does not exist", { dueDate: "2026-02-31" }],
  ])("rejects %s", (_case, change) => {
    expect(taskSchema.safeParse({ ...validTask, ...change }).success).toBe(false);
  });
});

describe("taskFiltersSchema", () => {
  it("ignores invalid values from the address bar", () => {
    expect(taskFiltersSchema.parse({ status: "NOPE", assignee: "", q: ["a", "b"] })).toEqual({});
  });
});
