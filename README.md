# Interview Prep

A web app for software engineering interview preparation, organised into tracks. Built with Next.js and TypeScript.

## Tracks

| Track | Covers | Status |
|---|---|---|
| Software Engineer | Data structures, algorithms, system design and behavioral rounds | 30-day course: all 30 lessons available |
| AI Engineer | Building, evaluating and serving LLM applications | Track page ready; content planned |
| Backend Engineer | APIs, databases, caching, queues and distributed systems | Track page ready; content planned |

The 30-day course began as a standalone HTML page. Days 1 to 7 come from that page, and days 8 to 30 were written for this app.

Lessons are HTML files in `frontend/content/`. To add one, add the file and mark its day as written in `frontend/lib/roadmap.ts`.

## Run it locally

Requires Node 26.

```bash
cd frontend
npm ci
npm run dev
```

Then open http://localhost:3000.

| Command | What it does |
|---|---|
| `npm run lint` | Runs ESLint |
| `npm run typecheck` | Checks types |
| `npm test` | Checks the lesson content |
| `npm run build` | Creates a production build |

## Repository layout

| Path | Contents |
|---|---|
| `frontend/` | The Next.js app |
| `legacy/` | The original HTML course |
| `docs/` | Plans and setup guides |
| `.github/workflows/` | The checks that run on pull requests and `main` |

To add or edit a track, change `frontend/lib/tracks.ts`.

## Deployment

GitHub Actions runs lint, type checks, tests and a build on every pull request and every push to `main`. Vercel deploys from the connected repository.

## Docs

- [Migration plan](docs/nextjs-migration-plan.md): design decisions and roadmap
- [Phase 1 guide](docs/implementation-phase-1.md): app, CI and deployment setup
