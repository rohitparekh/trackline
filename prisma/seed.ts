import "dotenv/config";
import { auth } from "../src/server/auth";
import { db } from "../src/server/db";
import { addDays, startOfTodayUtc } from "../src/lib/dates";

function requiredEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Set ${name} in .env before seeding.`);
  return value;
}

async function ensureUser(name: string, email: string, password: string) {
  const existing = await db.user.findUnique({ where: { email } });
  if (existing) return existing;

  // Go through Better Auth so it hashes the password.
  await auth.api.signUpEmail({ body: { name, email, password } });
  return db.user.findUniqueOrThrow({ where: { email } });
}

async function main() {
  const admin = await ensureUser("Asha Demo", "admin@example.com", requiredEnv("DEMO_ADMIN_PASSWORD"));
  const member = await ensureUser("Milo Demo", "member@example.com", requiredEnv("DEMO_MEMBER_PASSWORD"));
  await db.user.update({ where: { id: admin.id }, data: { role: "ADMIN" } });

  if ((await db.project.count()) > 0) {
    console.log("Projects already exist, so only the demo users were checked.");
    return;
  }

  const today = startOfTodayUtc();

  await db.project.create({
    data: {
      name: "Bakery website refresh",
      description: "New menu pages and an online cake order form for a sample bakery.",
      createdById: admin.id,
      members: { create: [{ userId: admin.id }, { userId: member.id }] },
      tasks: {
        create: [
          { title: "Collect menu photos", status: "DONE", assigneeId: member.id, dueDate: addDays(today, -6) },
          { title: "Write the order form copy", status: "IN_PROGRESS", assigneeId: member.id, dueDate: addDays(today, -2) },
          { title: "Design the seasonal page", status: "IN_PROGRESS", assigneeId: admin.id, dueDate: addDays(today, 3) },
          { title: "Test checkout on a phone", status: "TODO", assigneeId: member.id, dueDate: addDays(today, 8) },
          { title: "Choose a launch date", status: "TODO" },
        ],
      },
    },
  });

  await db.project.create({
    data: {
      name: "Studio booking calendar",
      description: "Internal calendar for a sample photography studio. Only the admin is assigned.",
      createdById: admin.id,
      members: { create: [{ userId: admin.id }] },
      tasks: {
        create: [
          { title: "List the rooms and opening hours", status: "DONE", assigneeId: admin.id },
          { title: "Agree the cancellation rules", status: "TODO", assigneeId: admin.id, dueDate: addDays(today, -1) },
        ],
      },
    },
  });

  console.log("Created demo users, projects and tasks.");
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => db.$disconnect());
