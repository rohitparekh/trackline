# Trackline: a client project tracker

A small full-stack app where a team manages client projects and the tasks inside them. All names and projects in it are invented sample data.

![Dashboard with task counts by status and overdue tasks](docs/dashboard.png)

![Project page with search, filters and tasks](docs/project.png)

**Live demo:** not deployed yet.

## What it does

- Sign up, log in and log out. New accounts are always members.
- Admins create, edit and delete every project and choose who is assigned.
- Members see and edit only the projects they are assigned to, and manage the tasks in them.
- Tasks have a status, a due date and an assignee.
- Tasks can be searched by title and filtered by status and assignee.
- The dashboard shows task counts by status and lists overdue tasks.

## Tech stack

Next.js (App Router), React, TypeScript in strict mode, PostgreSQL, Prisma, Better Auth, Zod, Tailwind CSS, Vitest and Playwright.

## Set up

You need Node.js 22.12 or newer (an even-numbered release) and PostgreSQL.

```bash
npm install
cp .env.example .env   # then fill in the values
npm run db:deploy      # create the tables
npm run db:seed        # add the demo users and projects
npm run dev
```

Open http://localhost:3000 and log in as `admin@example.com` or `member@example.com` with the passwords you set in `.env`.

## Tests

```bash
npm run lint
npm run typecheck
npm test               # permissions, validation and due dates

npx playwright install chromium
npm run build
npm run test:e2e       # log in, create a project, add a task, mark it done
```

The end-to-end test needs a seeded database. GitHub Actions runs all of these on every pull request.

## Where things are

| Folder | Contents |
|---|---|
| `src/server` | Authentication, permission rules and all database queries |
| `src/lib` | Validation schemas and date helpers |
| `src/app` | Pages and server actions |
| `src/components` | Forms, lists and shared interface parts |
| `prisma` | Database schema, migrations and seed script |

## Design decisions

- **Permissions sit next to the queries.** Every function in `src/server` takes the current user and checks access itself, so a page or action cannot skip the check. The rules are in one file, `permissions.ts`.
- **Hidden projects look missing.** A member who opens someone else's project gets "not found", which does not reveal that it exists.
- **Better Auth handles passwords and sessions.** The app never hashes or compares passwords. In production it also limits repeated login attempts.
- **Filters live in the address bar,** so a filtered list can be bookmarked or shared.
- **Due dates are plain calendar days in UTC.** A task is overdue from the day after its due date.

## Known limits

- No email verification or password reset.
- Admins are made in the database or by the seed script. There is no screen for changing roles.
- Lists are not paginated.
- "Today" is worked out in UTC, so near midnight it can differ from the user's local day.
- The login rate limit is kept in memory, so it is not shared between several servers.
