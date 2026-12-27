# Trackline: a client project tracker

Trackline is a small full-stack web app where a team manages client projects and the tasks inside them. It shows what is done, what is in progress and what is late. All names and projects in it are invented sample data.

![Dashboard with task counts, overall progress and overdue tasks](docs/dashboard.png)

![Project page with progress, search, filters and tasks](docs/project.png)

**Live demo:** not deployed yet.

## Features

### Accounts and roles

- Sign up, log in and log out. New accounts are always members.
- Permissions are checked on the server for every action.

| | Admin | Member |
|---|---|---|
| See projects | All | Only assigned ones |
| Create and delete projects | Yes | No |
| Edit project name and description | Yes | Assigned projects |
| Choose project members | Yes | No |
| Create, edit and delete tasks | All projects | Assigned projects |

### Dashboard

- Counts of tasks that are to do, in progress, done and overdue.
- One bar showing overall progress.
- A list of overdue tasks with their project, assignee and due date.
- The three newest projects.

### Projects

- A card for each project with its progress and members.
- Create, view, edit and delete.
- Removing a member also unassigns their tasks.

### Tasks

- Title, description, status, due date and assignee.
- Change the status straight from the task list.
- Search by title and filter by status and assignee. Filtered lists can be bookmarked.

### Interface and input

- Sidebar layout on wide screens and a top menu on phones.
- Labelled form fields, keyboard focus styles and clear error messages.
- Loading, empty and error states.
- All input is validated on the server.

## Tech stack

Next.js (App Router), React, TypeScript in strict mode, PostgreSQL, Prisma, Better Auth, Zod, Tailwind CSS, Vitest and Playwright.

## Set up

You need Node.js 22.12 or a later 22 release, or 24 or newer, and PostgreSQL.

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
