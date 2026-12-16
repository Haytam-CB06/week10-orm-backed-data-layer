# Week 10 Lab: An ORM-Backed Data Layer

The Task Board stores tasks in PostgreSQL through Prisma. Server pages and Server Actions call typed repositories, pagination is handled by the repository, and database errors are translated into small user-safe error shapes.

The starter's older Next.js version was upgraded to the patched Next.js 16 line, and its route parameters and action-state hooks use the current async APIs. The lab's Prisma 6.19.3 version is retained, while npm overrides patch its vulnerable configuration dependencies and Zod is pinned to a fixed release.

## Requirements

- Node.js 20.9 or newer and npm
- Docker Desktop (or Docker Engine with Compose) running
- Internet access for the first `npm ci` so Prisma can install its engine files

## Run locally

From this project folder:

```powershell
Copy-Item .env.example .env
npm ci
docker compose up -d
```

Wait for the `db` service to become ready, then apply the supplied SQL migrations and seed the starter rows once to a fresh database:

```powershell
npm run db:setup
npm run dev
```

Open <http://localhost:3000>. The first page shows the seeded tasks. Add a task, restart the Next.js server, and confirm the new task remains. If a container named `taskdb` from the previous lab is still present, remove that container before `docker compose up -d` so Compose can use the expected name; do not add `-v` because that also deletes Docker volumes.

`db:setup` creates the tables and loads sample data, so run it only once against a fresh database. The migrations and seed SQL are in `db/`. `.env` is ignored by Git; `.env.example` contains only the local development connection string.

## Prisma and data access

- `prisma/schema.prisma` maps the existing `users`, `projects`, and `tasks` tables, including their foreign keys, nullable fields, timestamp, and `due_date` column.
- `lib/prisma.ts` owns the shared Prisma Client instance.
- `lib/repositories/projects.ts` and `lib/repositories/tasks.ts` contain database queries. Pages and actions do not import Prisma Client directly.
- `lib/store.ts` was removed; application data now survives a server restart.

Useful commands:

```bash
npm run prisma:validate
npm run prisma:generate
npm run typecheck
npm run build
```

After changing `prisma/schema.prisma`, run `npm run prisma:generate` again. The project deliberately keeps the lab's SQL migrations instead of switching to Prisma Migrate.

## Pagination

The task list shows five tasks per page, ordered by ID. `listTasks(page, size)` uses Prisma's `skip` and `take`, and counts all rows in parallel to calculate the total and page count. With a page size of five, page 2 uses `skip: 5, take: 5`, which is equivalent to SQL `LIMIT 5 OFFSET 5`. Page 1 uses `LIMIT 5 OFFSET 0`. A non-positive or non-numeric page becomes page 1; a page above the last page redirects to the last valid page.

## Error behavior

| Cause | Prisma / application code | Message shown to the user |
| --- | --- | --- |
| Empty or invalid title | Zod `INVALID` | Title is required |
| Update a task ID that does not exist | Prisma `P2025` → `NOT_FOUND` | We could not find that item. |
| Create a task for a missing project | Prisma `P2003` → `BAD_REFERENCE` | A related item is missing. |
| Any other server or database failure | `SERVER_ERROR` | Something went wrong. Please try again. |

Raw server errors are logged for debugging and are not returned to the browser. The form renders field validation next to its input and displays database failures as a general alert.

## Lab reflections

Pages and components should use repositories instead of importing the ORM because that keeps SQL access in one layer and gives the UI a stable, typed interface. It also makes query behavior easier to change without mixing persistence details into rendering or form handling.

Redirecting `page=99` to the last page prevents the user from landing on an empty, out-of-range page. For an unknown task ID or a broken project reference, the UI receives a fixed friendly message; the raw Prisma message stays in the server log so database and schema details are not exposed.

## Verification

The GitHub Actions workflow runs Prisma schema validation, TypeScript typechecking, and a production build on pushes and pull requests. For a local end-to-end check, create a task and restart the app, test both pagination links and the invalid page URLs, submit an empty title, then use browser developer tools to submit a missing task ID and project ID as described in the lab sheet.
