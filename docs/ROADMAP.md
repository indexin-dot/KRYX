# KRYX TECH Control Center — Operational Roadmap

Status labels: DONE = verified in the live system or repository; IN PROGRESS = actively implemented; BLOCKED = dependency prevents progress; TODO = not yet implemented.

## Foundation
- [x] Confirm dedicated GitHub repository: indexin-dot/KRYX.
- [x] Confirm Neon project and designated production branch.
- [x] Create Neon development branch: control-center-dev.
- [x] Create initial PostgreSQL tables in development.
- [ ] Import and reconcile SQLite data into Neon development.
- [ ] Audit original Node.js application and map every SQLite table/API route.
- [ ] Define and version database migrations.

## Application
- [ ] Port existing backend to PostgreSQL without losing current functionality.
- [ ] Integrate KRYX TECH visual identity: dark surfaces, white typography, cyan X/accents.
- [ ] Integrate the vNext dashboard into the real application.
- [ ] Add project switcher and strict project-context isolation.
- [ ] Add Projects, Tasks, Roadmap, Agents, Workflows, Knowledge/Skills, Activity, and Settings views.
- [ ] Add evidence-backed status and progress reporting.

## Security and operations
- [ ] Implement private authentication and secure session handling.
- [ ] Add authorization checks to every server-side operation.
- [ ] Add audit trail and approval gates for sensitive agent actions.
- [ ] Configure backups and restore verification.
- [ ] Add automated tests and migration checks.

## Agents and integrations
- [ ] Integrate OpenAI Agents SDK for JavaScript/TypeScript.
- [ ] Integrate Codex for scoped engineering tasks.
- [ ] Add Codex Security scanning.
- [ ] Add repeatable evaluations and regression checks.
- [ ] Connect GitHub, Vercel, Neon, and selected MCP tools with least privilege.

## Deployment
- [ ] Create a dedicated Vercel project linked only to indexin-dot/KRYX.
- [ ] Configure secrets and Neon development connection.
- [ ] Deploy a protected preview and verify authentication.
- [ ] Validate data, access isolation, backups, and logs.
- [ ] Promote to production only after explicit approval.

## INDEXIN operational snapshot
This is a planning snapshot from the project context, not a live repository audit. Previously recorded work includes Base Mainnet V4 integration, Factory/Vault/Router verification, admission-policy enforcement, Safe 2-of-2 governance and 48-hour Timelock validation, and CI/Quality Gates. Before marking any of these complete here, retrieve current evidence from the official INDEXIN repository and roadmap. Do not copy INDEXIN source or credentials into this repository.

## KES DAO boundary
KES DAO remains a separate project and repository. Only project-level status summaries may be displayed in this Control Center; its source code, credentials, database, and internal records remain separate.
