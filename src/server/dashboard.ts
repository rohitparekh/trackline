import { startOfTodayUtc } from "@/lib/dates";
import { db } from "@/server/db";
import type { Actor } from "@/server/permissions";
import { visibleProjects } from "@/server/projects";

export async function getDashboard(actor: Actor) {
  const project = visibleProjects(actor);

  const [groups, overdue] = await Promise.all([
    db.task.groupBy({ by: ["status"], where: { project }, _count: true }),
    db.task.findMany({
      where: { project, status: { not: "DONE" }, dueDate: { lt: startOfTodayUtc() } },
      orderBy: { dueDate: "asc" },
      include: {
        project: { select: { id: true, name: true } },
        assignee: { select: { name: true } },
      },
    }),
  ]);

  const counts = { TODO: 0, IN_PROGRESS: 0, DONE: 0 };
  for (const group of groups) counts[group.status] = group._count;

  return { counts, overdue };
}
