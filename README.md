# KRYX TECH Control Center

Private operations console for KRYMYC projects.

## Brand identity
- Product name: **KRYX TECH**
- Wordmark: **KRYX**, with the X in electric cyan; TECH as a restrained descriptor.
- Interface: near-black surfaces, white and muted-gray typography, electric-cyan accents.
- Do not apply KRYX branding to the individual products INDEXIN or KES DAO.

## Project isolation
This repository is exclusively for the KRYX TECH Control Center. Do not mix its source, credentials, deployments, database records, or project context with INDEXIN or KES DAO.

## Infrastructure
- GitHub: indexin-dot/KRYX
- Neon project: misty-snow-88553732
- Neon production branch: br-hidden-waterfall-bgw1hlz9
- Neon development branch: br-bitter-shadow-bgs26wiv (control-center-dev)
- PostgreSQL database: neondb
- Vercel: not yet configured for this repository

## Development rules
1. Keep production and development branches separate.
2. Use Neon control-center-dev for schema and data migration work.
3. Never commit secrets, connection strings, wallet keys, local SQLite databases, or .env files.
4. Back up and verify data before migration or destructive operations.
5. Keep projects, tasks, documents, activity, sessions, agents, and permissions isolated by project.
6. Roadmap status must be evidence-based; do not mark work complete without verification.
7. Do not deploy production without an explicit release decision.

## Roadmap
- [Architecture](docs/ARCHITECTURE.md)
- [Operational roadmap](docs/ROADMAP.md)
