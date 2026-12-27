# Interview Prep

A web app for software engineering interview preparation, organised into tracks. Built with Next.js and TypeScript.

## Tracks

| Track | Covers | Status |
|---|---|---|
| Software Engineer | Data structures, algorithms, system design and behavioral rounds | Track page ready; 30-day course being moved into the app |
| AI Engineer | Building, evaluating and serving LLM applications | Track page ready; content planned |
| Backend Engineer | APIs, databases, caching, queues and distributed systems | Track page ready; content planned |

The 30-day course began as a standalone HTML page. The first seven lessons are written, and the remaining days are outlined. Until it moves into the app, open `legacy/index.html` in a browser to read it.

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

GitHub Actions runs lint, type checks and a build on every pull request and every push to `main`. Vercel deploys from the connected repository.

## Docs

- [Migration plan](docs/nextjs-migration-plan.md): design decisions and roadmap
- [Phase 1 guide](docs/implementation-phase-1.md): app, CI and deployment setup
