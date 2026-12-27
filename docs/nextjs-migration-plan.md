# Plan: turn the 30-day course into a Next.js interview prep app

Written 2026-12-26. Status: proposed, nothing built yet.

## Goal

A statically generated Next.js app with several interview tracks. **Software Engineer** is the default track and holds the existing 30-day course. **AI Engineer** and **Backend Engineer** come next. The code lives on GitHub, GitHub Actions tests and deploys it, and Vercel hosts it.

**Not in the first release:** accounts, a database, running code in the browser, or new lesson content. Progress stays in the browser, as it does today.

## What exists today

| File | What it holds | What happens to it |
|---|---|---|
| `index.html` | Styles, the roadmap for all 30 days, a JSON list of days, and all the page logic | Split into data, components and CSS, then removed |
| `days/day01.html` to `day07.html` | The seven written lessons, as HTML fragments | Moved into `content/`, wording unchanged |
| `days/lessons.js`, `build.py` | A copy of the lessons so the page works from disk | Removed; Next.js does this job at build time |

- Days 1–7 are written. Days 8–30 have only a title, summary and problem list.
- The written lessons contain 44 problems, each with one "Done" checkbox and one notes box.
- The lesson markup is consistent: the same classes for problems, hints, solutions, quizzes and code. That makes automatic conversion practical.
- The folder is not a git repository yet. `../course-30-days` is an identical copy of the original and serves as a backup.

## Main decisions

| Topic | Decision | Reason |
|---|---|---|
| Rendering | App Router, every page generated at build time | The content is fixed, so there is no server to run |
| Lesson format | Keep the HTML files and convert them to React components at build time | Rewriting about 330 KB of finished lessons as MDX adds risk and no benefit. New lessons can use the same format |
| Course and track data | JSON files checked with Zod | A mistake fails the build instead of breaking a page |
| Styling | Move the existing CSS over, with fonts through `next/font` | It already handles dark mode and phones. Tailwind would mean a restyle |
| Progress | `localStorage` behind one small module | A database can replace it later without touching the pages |
| Deployment | GitHub Actions deploys with the Vercel CLI; Vercel's own Git deploys are off | One pipeline, and nothing ships unless the checks pass |

### Versions

Checked against npm and the Vercel docs on 2026-12-26.

| Package | Use | Note |
|---|---|---|
| Node | 26.x | Vercel's default, and the major version installed locally |
| Next.js / React | 16.5 / 19.3 | |
| TypeScript | **6.0.x, not 7** | The lint tooling behind `eslint-config-next` requires a version below 6.1 |
| ESLint | 10.x | Version 9 is no longer supported. Installing prints peer warnings, but linting works |
| Others | `zod`, `html-react-parser`, `shiki`, `vitest`, `@playwright/test` | Commit the lockfile |

## Pages

| URL | Page |
|---|---|
| `/` | Short introduction and a card per track, with Software Engineer first and marked as the default |
| `/tracks/software-engineer` | Track page: information, then options |
| `/tracks/software-engineer/30-day-course` | Course roadmap (today's home page) |
| `/tracks/software-engineer/30-day-course/day-1` | Lesson |

**A track page has two parts:**

1. **Information:** what the role involves, what its interviews test, the usual rounds, and who the track suits.
2. **Options:** a card for each way to prepare. The types are `course`, `guide` and `question-bank`.

Only `course` is built in the first release. An option without content is shown as "Coming soon" and has no link.

| Track | First release | Later options |
|---|---|---|
| Software Engineer (default) | 30-day course | Question bank by pattern, behavioral guide |
| AI Engineer | Information page, options marked "Coming soon" | LLM fundamentals, RAG and evaluation, agents, LLM system design |
| Backend Engineer | Information page, options marked "Coming soon" | APIs, databases, caching and queues, distributed systems |

Days 22–27 of the default course cover system design, object-oriented design and AI engineering. They stay there as introductions; the advanced tracks should link to them and go deeper.

## Project layout

```text
app/
  layout.tsx  page.tsx  globals.css  not-found.tsx
  tracks/[track]/page.tsx
  tracks/[track]/[course]/page.tsx
  tracks/[track]/[course]/[lesson]/page.tsx
components/        CourseMap, LessonBody, CodeBlock, DoneCheckbox, NoteBox, ProgressMeter
content/tracks/
  software-engineer/
    track.json
    30-day-course/
      course.json          weeks, days, summaries, problem lists
      lessons/day-01.html ...
  ai-engineer/track.json
  backend-engineer/track.json
lib/
  content.ts       loads and validates content (server only)
  schema.ts        Zod schemas
  progress.ts      all localStorage access
scripts/           one-off extraction script
tests/             unit and end-to-end tests
.github/workflows/ci-cd.yml
```

Adding a lesson means adding one HTML file and marking its day ready in `course.json`. Adding a track means adding a folder with a `track.json`. Neither needs a code change.

## How the parts work

### Lessons

`LessonBody` runs on the server, reads the HTML file and swaps certain elements for components:

| In the HTML | Becomes |
|---|---|
| `input[data-key]` | `DoneCheckbox` |
| `textarea[data-note]` | `NoteBox`, which saves shortly after typing stops |
| `pre > code.py` | `CodeBlock`, coloured by Shiki at build time, with a copy button |
| `h2` | Unchanged, but also collected for the "On this page" list |

- **Tables need a fix during conversion.** All seven lessons have a table with `<tr>` directly inside `<table>`. Browsers silently insert a `<tbody>`, React does not, and the difference causes hydration errors. The converter must add the missing `<tbody>`.
- **Lesson HTML is trusted** because it comes only from this repository. Never pass user-submitted HTML through this path.
- Lesson routes use `generateStaticParams` with `dynamicParams = false`, so an unwritten day returns a 404.

### Progress

- Today's keys look like `c30-done-d1-p1`. New keys include the track and course, for example `prep:v1:software-engineer/30-day-course:done:d1-p1`, so two courses cannot collide.
- Pages are built without knowing anyone's progress, so the first render shows an empty state and fills in after load. `useSyncExternalStore` handles this without hydration warnings.
- **Existing ticks and notes will not carry over by themselves.** Browsers keep storage separate for each site address. Phase 5 adds export and import, which also lets you move progress between devices.

## Build phases

### Phase 1: basic app and deployment

Step-by-step instructions: [implementation-phase-1.md](implementation-phase-1.md).

1. Run `git init`, commit the current files unchanged, then move them to `legacy/`.
2. Generate the Next.js app in a temporary folder and copy it in, because the generator refuses a folder with conflicting files.
3. Pin the versions above, and add a basic home page and track pages.
4. Set up GitHub, Vercel and the workflow, with lint, type check and build as the checks.

**Done when:** a merge to `main` reaches the production URL through GitHub Actions.

### Phase 2: move the content

1. Write a script that extracts all 30 days from `index.html` into `course.json`.
2. Move the seven lesson files into `content/`.
3. Write the schemas, the loader and the three `track.json` files, which replace `lib/tracks.ts`.
4. Add Vitest and run it in the workflow.

**Done when:** tests confirm 30 days in 4 weeks, 7 of them ready, 44 problems, and that every problem listed in `course.json` exists in its lesson.

### Phase 3: rebuild the course

1. Move the CSS and fonts over.
2. Build the roadmap, course map, lesson page, previous and next links, and the "On this page" list.
3. Add checkboxes, notes, progress counts and code blocks.
4. Add the Playwright tests and run them in the workflow.

**Done when:** all seven lessons match the original side by side, on desktop and phone widths, in light and dark mode, with no console errors.

### Phase 4: finish the tracks

1. Complete the home page and track pages, and write the information text for all three tracks.
2. Add page titles, descriptions, a sitemap and a 404 page.
3. Delete `legacy/`.

**Done when:** all three tracks are complete enough to share, and nothing depends on the old files.

### Phase 5: after launch

In suggested order: progress export and import, lessons for days 8–30, the first AI Engineer course, the first Backend Engineer course, then a question bank. Consider accounts only if syncing between devices becomes a real need.

## CI/CD

| Event | Checks | Deploys to |
|---|---|---|
| Pull request | Yes | Preview URL |
| Push to `main` | Yes | Production |

Phase 1 starts with lint, type check and build; the tests join in Phases 2 and 3. The full set is lint, type check, unit and content tests, a production build, and Playwright tests against that build. The Playwright tests cover:

- opening a lesson from the home page
- a tick and a note surviving a reload
- an unwritten day returning a 404
- every page loading without console errors

```yaml
name: CI/CD
on:
  pull_request:
  push:
    branches: [main]
permissions:
  contents: read
concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}

jobs:
  checks:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 26, cache: npm }
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm test
      - run: npm run build
      - run: npx playwright install --with-deps chromium
      - run: npm run test:e2e

  deploy:
    needs: checks
    # Pull requests from forks cannot read secrets, so they are checked but not deployed.
    if: github.event_name == 'push' || github.event.pull_request.head.repo.full_name == github.repository
    runs-on: ubuntu-latest
    env:
      VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
      VERCEL_ORG_ID: ${{ secrets.VERCEL_ORG_ID }}
      VERCEL_PROJECT_ID: ${{ secrets.VERCEL_PROJECT_ID }}
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with: { node-version: 26, cache: npm }
      - run: npm install --global vercel@69
      - name: Preview
        if: github.event_name == 'pull_request'
        run: |
          vercel pull --yes --environment=preview --git-branch="$GITHUB_HEAD_REF"
          vercel build
          url=$(vercel deploy --prebuilt)
          echo "Preview: $url" >> "$GITHUB_STEP_SUMMARY"
      - name: Production
        if: github.event_name == 'push'
        run: |
          vercel pull --yes --environment=production
          vercel build --prod
          vercel deploy --prebuilt --prod
```

This is a starting point and has not been run.

### One-time setup

1. Create the GitHub repository and push `main`. The `gh` command is not installed here, so use the website or install it first.
2. Run `vercel link` locally. It writes the organisation and project IDs to `.vercel/project.json`. Keep `.vercel/` out of git.
3. Create a Vercel token, then add `VERCEL_TOKEN`, `VERCEL_ORG_ID` and `VERCEL_PROJECT_ID` as GitHub Actions secrets.
4. Commit a `vercel.json` that turns off Vercel's own Git deploys, so nothing deploys twice:

   ```json
   {
     "$schema": "https://openapi.vercel.sh/vercel.json",
     "git": { "deploymentEnabled": false }
   }
   ```

5. Make the first deployment from `main`. Vercel treats a new project's first deployment as production, even when it is meant as a preview.
6. Protect `main` so that changes need a pull request with `checks` passing.

**Rollback:** promote the previous deployment in the Vercel dashboard or run `vercel rollback <previous-deployment-url>`, then revert the commit on `main`.

## Risks

| Risk | How the plan handles it |
|---|---|
| Lesson content is lost or altered in conversion | Lesson wording is not edited; tests count problems, and lessons are compared with the original |
| Upgrading to TypeScript 7 breaks linting | The version is pinned; upgrade when `eslint-config-next` supports them |
| Changing a problem ID later loses saved progress | Treat IDs such as `d1-p1` as permanent |
| The new tracks look empty at launch | Each has a useful information page, and unfinished options are clearly labelled |

## Decisions for you

The plan proceeds with the defaults unless you change them.

1. **Public or private repository?** Default: private. GitHub's free plan only enforces branch protection on public repositories, so with a free private one, step 6 relies on habit. If you go public, check which email address your commits will show.
2. **Which advanced track gets a full course first?** Default: AI Engineer.
3. **Should unfinished tracks be visible at launch?** Default: yes, with their information page.
