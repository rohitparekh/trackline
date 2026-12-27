import { describe, expect, it } from "vitest";
import { isOverdue } from "@/lib/dates";

const now = new Date("2026-03-09T15:00:00Z");
const yesterday = new Date("2026-03-08T00:00:00Z");
const today = new Date("2026-03-09T00:00:00Z");

describe("isOverdue", () => {
  it("is true once the due day has passed", () => {
    expect(isOverdue({ status: "TODO", dueDate: yesterday }, now)).toBe(true);
  });

  it("is false on the due day, when done, or without a date", () => {
    expect(isOverdue({ status: "TODO", dueDate: today }, now)).toBe(false);
    expect(isOverdue({ status: "DONE", dueDate: yesterday }, now)).toBe(false);
    expect(isOverdue({ status: "TODO", dueDate: null }, now)).toBe(false);
  });
});
