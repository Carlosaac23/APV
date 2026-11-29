# Repository Guidelines

## Project Structure

- `client/` contains the React and Vite app. Route screens live in `client/src/pages/`, reusable UI in `client/src/components/`, and shared styling in `client/src/index.css`. See `client/AGENTS.md` for frontend conventions.
- `server/` contains the TypeScript Express API. `server/server.ts` starts the process and `server/app.ts` mounts the routes. Keep request handling in `routes/` and `controllers/`, Zod validation in `schemas/`, and MongoDB connection code in `db/`, relative to `server/`.
- The root `pnpm-workspace.yaml` and `pnpm-lock.yaml` manage both apps. Commit the root lockfile when dependencies change.

## Build and Development

Run these commands from the repository root.

- `pnpm install` installs dependencies for both apps.
- `pnpm -r --parallel run dev` starts Vite and the watched API together. To run a single app, use `pnpm --filter apv-backend run dev` or select `apv-frontend`.
- `pnpm -r run build` builds the client with Vite and compiles the server with TypeScript.
- `pnpm -r run lint` runs Oxlint and `pnpm -r run fmt:check` checks formatting with Oxfmt.

Set `VITE_BACKEND_URL` in `client/.env.local` to the API origin. Set `MONGO_URI`, `JWT_SECRET`, and `FRONTEND_URL` in `server/.env.development`, plus the `EMAIL_*` settings when exercising account email flows. Keep secrets out of Git.

## Coding Style

Use two-space indentation and single quotes, following each app's Oxfmt configuration. Name React components in PascalCase and hooks with the `use` prefix, such as `useLogin`. Use `@` for client imports from `src/`. Keep `.js` extensions on relative imports in server TypeScript to match the emitted Node.js ESM files.

## Testing

Neither app has an automated test runner or coverage target. Run the relevant build and lint checks, then exercise the affected flows locally. For API contract changes, verify the endpoint and the client screen that consumes it.

## Commits and Pull Requests

Whenever the user requests Git commits, delegate the task to the committer subagent. Wait for it to finish and report the results.
