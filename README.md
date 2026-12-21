# KRYX TECH Control Center

Private operations console for KRYMYC projects, built with Next.js 15 and Neon PostgreSQL.

## Brand identity
- Wordmark KRYX with electric-cyan X; TECH descriptor.
- Near-black UI, white/muted-gray typography, cyan accent.
- KRYX branding applies only to this Control Center, not INDEXIN or KES DAO.

## Infrastructure
- GitHub: indexin-dot/KRYX
- Neon project: misty-snow-88553732
- Application data branch: kryx-control-panel-live (dedicated branch)
- Database: neondb
- Vercel target: Primary account / team krymyc
- Vercel project: kryx-control-center

## Security
- Password-based login; no public dashboard routes.
- Password and signing secret are Vercel encrypted environment variables.
- Signed, HTTP-only, Secure, SameSite=Strict session cookie with 12-hour expiry.
- Database connection is server-only and never sent to the browser.
- Required Production environment variables: DATABASE_URL, KRYX_PASSWORD, AUTH_SECRET.
- AUTH_SECRET must be a random value of at least 32 characters.
- Set KRYX_PASSWORD to a long unique password. Never commit secrets or share them in source files.

## Data isolation
- Project/task/document/activity/session data is held in the dedicated Neon branch.
- INDEXIN, KES DAO, SYMStocks, KRYMYC Gallery and Control Center are separate project records.
- Never point the app to unrelated project databases or repositories.

## Local development
`npm install && npm run dev`

Copy `.env.example` to `.env.local` and fill the three variables locally. Never commit `.env.local`.

## Release rules
- Keep the Neon project default production branch untouched.
- Verify Preview build and access control before promoting.
- Do not mark tasks DONE without reproducible evidence.
