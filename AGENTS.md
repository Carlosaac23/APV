# Repository Guidelines

## Project Structure

- `client/` contains the React and Vite app. Route screens live in `client/src/pages/`, reusable UI in `client/src/components/`, and shared styling in `client/src/index.css`.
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

Neither app has an automated test runner or coverage target. Run the relevant build, lint, and formatting checks, then exercise the affected flows locally.

For API contract changes, verify the endpoint and the client screen that consumes it.

Do not introduce testing frameworks or additional dependencies unless explicitly approved by the user.

## Subagent Delegation

The primary agent is responsible for planning, coordination, and final verification. Delegate specialized tasks to the appropriate subagents defined in `.codex/agents/` or provided by Codex.

### Explorer

- Delegate codebase exploration to `explorer` before planning complex changes.
- Request relevant files, dependencies, execution flows, and existing conventions.
- Use its findings to produce the implementation plan.
- Do not delegate architectural decisions or implementation tasks to `explorer`.

### Implementer

- Whenever the user approves a plan or requests its implementation, always delegate execution to `implementer`.
- Provide the complete approved plan without modifying or omitting details.
- Wait for the implementer to finish before proceeding.
- Resolve any questions or blockers raised by the implementer.
- Consult the user if resolving a blocker requires changing the approved plan.
- Do not delegate the planning phase to `implementer`.

### Tester

- Delegate testing and validation to `tester` after implementation.
- Require relevant build, lint, and formatting checks.
- Verify affected application flows and API contracts.
- Create or update automated tests only when an existing testing framework is available or the user explicitly approves introducing one.
- Do not proceed to final approval while relevant validation failures remain unresolved.
- Report any checks that could not be performed.

### Reviewer

- Delegate code review to `reviewer` after implementation and validation.
- Require verification against the original approved plan.
- Prioritize correctness, security, regressions, and maintainability.
- Delegate necessary corrections back to `implementer`.
- Consult the user before making corrections that change the approved plan.
- Repeat validation and review after corrections.

### Committer

- Whenever the user requests Git commits, delegate the task to `committer`.
- Wait for the committer to finish and report the results.
- Only create commits when explicitly requested by the user.
- Never push changes automatically.

### General Rules

- The primary agent owns planning, coordination, and final verification.
- Provide each subagent with sufficient context, requirements, and constraints.
- Ensure all subagents follow repository guidelines and conventions.
- Do not delegate unnecessarily for trivial tasks, except where delegation is explicitly required.
- Never allow multiple subagents to modify the same files concurrently.
- Do not silently modify the approved plan or expand its scope.
- Do not proceed with unresolved blockers that require user clarification.
- Verify subagent results before reporting task completion.
- Report unresolved blockers, validation failures, and deviations to the user.
