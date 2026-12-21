# KRYX TECH Control Center — Architecture

## Product purpose
A private, browser-accessible command center to manage KRYMYC projects, agents, tasks, workflows, knowledge, Skills, activity, and releases.

## Target architecture
- Web application: Next.js / React (implementation choice to be confirmed after source audit).
- Server: Node.js / TypeScript APIs.
- Database: Neon PostgreSQL.
- Hosting: a dedicated Vercel project linked only to this repository.
- Authentication: private single-owner access initially; secure sessions and server-side authorization.
- Agent orchestration: OpenAI Agents SDK for JavaScript/TypeScript.
- Engineering execution: Codex integration, with explicit scoped permissions.
- Security: Codex Security and human approval for sensitive actions.
- Evaluation: OpenAI Evals or equivalent repeatable regression suite.
- Integrations: MCP tools with per-project credentials and least privilege.

## Data domains
Projects, tasks, requests, documents/knowledge, Skills, agents, workflows, activity events, work sessions, settings, credentials references, and approval records.

## Isolation and safety
- Each project has its own context, tasks, workflows, documents, and agent permissions.
- INDEXIN and KES DAO must remain separate products.
- Secrets are stored only in managed environment variables or a dedicated secret store.
- Database migrations are versioned and reversible where practical.
- All consequential agent actions are auditable and gated by approval.

## Current implementation state
The original local application uses Node.js and SQLite. A consistent SQLite backup was created and integrity-checked. A Neon development branch named `control-center-dev` was created from the designated Neon production branch. Initial PostgreSQL tables exist in development; data migration and backend adaptation are not yet verified.

## Deployment state
No Vercel project is currently linked to this repository. Do not claim the web application is online until a successful deployment URL and private-access controls have been verified.
