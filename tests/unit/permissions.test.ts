import { describe, expect, it } from "vitest";
import { canAdministerProjects, canBeAssigned, canWorkOnProject, type Actor } from "@/server/permissions";

const admin: Actor = { id: "admin", role: "ADMIN" };
const member: Actor = { id: "member", role: "MEMBER" };

describe("canAdministerProjects", () => {
  it("allows admins only", () => {
    expect(canAdministerProjects(admin)).toBe(true);
    expect(canAdministerProjects(member)).toBe(false);
  });
});

describe("canWorkOnProject", () => {
  it("allows admins even when they are not assigned", () => {
    expect(canWorkOnProject(admin, { memberIds: [] })).toBe(true);
  });

  it("allows members who are assigned", () => {
    expect(canWorkOnProject(member, { memberIds: ["member"] })).toBe(true);
  });

  it("blocks members who are not assigned", () => {
    expect(canWorkOnProject(member, { memberIds: ["someone-else"] })).toBe(false);
  });
});

describe("canBeAssigned", () => {
  it("accepts only people who belong to the project", () => {
    expect(canBeAssigned("member", { memberIds: ["member"] })).toBe(true);
    expect(canBeAssigned("outsider", { memberIds: ["member"] })).toBe(false);
  });
});
