# Phase 1: basic app, GitHub Actions and Vercel

A step-by-step guide to follow yourself. The wider plan is in [nextjs-migration-plan.md](nextjs-migration-plan.md).

**At the end you will have** a small Next.js app with a home page and three track pages, live on Vercel. GitHub Actions checks every change. Vercel gives every pull request a preview URL and deploys every merge to `main` to production. All Vercel setup is done in the browser.

**Not in this phase:** the 30-day course itself. It is moved to `legacy/` and still opens from there; its card says "Coming soon" until Phase 2.

**What was tested:** steps 3 to 5 were applied to a copy of this project on 2026-12-26, and the commands that the workflow's `checks` job runs all passed. Steps 6 to 8 need your GitHub and Vercel accounts, so they have not been run; the Vercel steps follow its current documentation.

**Progress:** steps 1 and 2 are done. Continue from step 3.

## Layout

The Next.js app lives in `frontend/`. The repository root holds everything else.

```text
job-prep-app/
  .github/workflows/ci.yml      must be at the root, or GitHub ignores it
  docs/
  legacy/                       the original course
  frontend/                     the Next.js app
    app/  lib/
    package.json
```

Run `npm` commands from `frontend/`. Each step starts with the folder to be in.

## Before you start

- Node 26 (`node -v`). You have it already.
- A GitHub account and a Vercel account.

## Step 1: save the original in git (done)

```bash
cd /Users/abehera/JobPrep/Interview/job-prep-app
```

1. Create the repository and set who the commits are from. This email is visible to anyone who can see the repository, so choose it deliberately. GitHub offers a private `noreply` address under **Settings > Emails**.

   ```bash
   git init -b main
   git config user.name "Your Name"
   git config user.email "you@example.com"
   ```

2. Commit the files as they are now, then move the old course into `legacy/`.

   ```bash
   git add -A
   git commit -m "Add original 30-day course"
   mkdir legacy
   git mv index.html build.py days legacy/
   git commit -m "Move original course to legacy"
   ```

**Check:** open `legacy/index.html` in a browser. The course should work as before.

## Step 2: create the Next.js app (done)

Kept for reference. From the project root:

```bash
npx create-next-app@16.5.3 frontend --ts --eslint --app --empty \
  --no-tailwind --no-src-dir --import-alias "@/*" --use-npm \
  --disable-git --skip-install --yes
cd frontend
npm pkg set name=job-prep-app engines.node=26.x \
  scripts.lint="eslint ." \
  scripts.typecheck="next typegen && tsc --noEmit" \
  devDependencies.typescript=6.0.3 \
  devDependencies.@types/node=^26
npm install
```

- Keep TypeScript on 6.0.x. The lint setup does not support version 7 yet.
- `ERESOLVE overriding peer dependency` warnings are expected. Some lint plugins do not list ESLint 10 yet, but linting works.
- Keep the generated `AGENTS.md`. It holds notes for coding tools, and `next dev` adds it back if you remove it.

## Step 3: add the basic pages

```bash
cd /Users/abehera/JobPrep/Interview/job-prep-app/frontend
mkdir -p lib "app/tracks/[track]"
```

Create or **replace the whole contents** of these files.

### `frontend/next.config.ts` (replace)

The generated file turns on Cache Components, which cannot be combined with the `dynamicParams` setting used on the track page.

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

export default nextConfig;
```

### `frontend/lib/tracks.ts` (new)

All the track text lives here. To add a track, add an entry.

```ts
export type TrackOption = {
  title: string;
  description: string;
  href?: string; // leave out until the page exists; it then shows as "Coming soon"
};

export type Track = {
  slug: string;
  title: string;
  summary: string;
  isDefault?: boolean;
  options: TrackOption[];
};

export const tracks: Track[] = [
  {
    slug: "software-engineer",
    title: "Software Engineer",
    summary: "Data structures, algorithms, system design and behavioral rounds.",
    isDefault: true,
    options: [
      {
        title: "30-day interview course",
        description: "One lesson a day, with worked examples and practice problems.",
      },
    ],
  },
  {
    slug: "ai-engineer",
    title: "AI Engineer",
    summary: "Building, evaluating and serving applications based on LLMs.",
    options: [
      {
        title: "AI engineering course",
        description: "RAG, evaluation, agents and LLM system design.",
      },
    ],
  },
  {
    slug: "backend-engineer",
    title: "Backend Engineer",
    summary: "APIs, databases, caching, queues and distributed systems.",
    options: [
      {
        title: "Backend engineering course",
        description: "API design, data modelling and scaling.",
      },
    ],
  },
];

export function getTrack(slug: string) {
  return tracks.find((track) => track.slug === slug);
}
```

### `frontend/app/layout.tsx` (replace)

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Interview Prep", template: "%s | Interview Prep" },
  description: "Interview preparation tracks for software engineers.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/">Interview Prep</Link>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
```

### `frontend/app/page.tsx` (replace)

```tsx
import Link from "next/link";
import { tracks } from "@/lib/tracks";

export default function HomePage() {
  return (
    <>
      <h1>Prepare for your next interview</h1>
      <p>Pick a track. Start with Software Engineer if you are not sure.</p>
      <ul className="cards">
        {tracks.map((track) => (
          <li key={track.slug} className="card">
            <h2>
              <Link href={`/tracks/${track.slug}`}>{track.title}</Link>
            </h2>
            <p>{track.summary}</p>
            {track.isDefault && <span className="tag">Start here</span>}
          </li>
        ))}
      </ul>
    </>
  );
}
```

### `frontend/app/tracks/[track]/page.tsx` (new)

```tsx
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getTrack, tracks } from "@/lib/tracks";

type Props = { params: Promise<{ track: string }> };

// Only the tracks listed in lib/tracks.ts exist. Any other URL is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return tracks.map((track) => ({ track: track.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const track = getTrack((await params).track);
  return { title: track?.title, description: track?.summary };
}

export default async function TrackPage({ params }: Props) {
  const track = getTrack((await params).track);
  if (!track) notFound();

  return (
    <>
      <h1>{track.title}</h1>
      <p>{track.summary}</p>
      <h2>Ways to prepare</h2>
      <ul className="cards">
        {track.options.map((option) => (
          <li key={option.title} className="card">
            <h3>
              {option.href ? (
                <Link href={option.href}>{option.title}</Link>
              ) : (
                option.title
              )}
            </h3>
            <p>{option.description}</p>
            {!option.href && <span className="tag">Coming soon</span>}
          </li>
        ))}
      </ul>
    </>
  );
}
```

### `frontend/app/globals.css` (new)

```css
:root {
  color-scheme: light dark;
  --paper: light-dark(#f2f4f7, #141925);
  --sheet: light-dark(#ffffff, #1b2130);
  --ink: light-dark(#1b2230, #e6e9ef);
  --muted: light-dark(#5a6475, #9aa3b2);
  --rule: light-dark(#d6dce6, #2e3647);
  --pen: light-dark(#2946b8, #9db2ff);
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  background: var(--paper);
  color: var(--ink);
  font: 17px/1.6 system-ui, sans-serif;
}

a {
  color: var(--pen);
}

.site-header {
  padding: 12px 20px;
  border-bottom: 1px solid var(--rule);
  font-weight: 600;
}

main {
  max-width: 960px;
  margin: 0 auto;
  padding: 24px 20px 64px;
}

.cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 16px;
  padding: 0;
  list-style: none;
}

.card {
  padding: 16px 20px;
  background: var(--sheet);
  border: 1px solid var(--rule);
  border-radius: 10px;
}

.card h2,
.card h3 {
  margin: 0;
  font-size: 1.2rem;
}

.tag {
  color: var(--muted);
  font-size: 0.85rem;
}
```

## Step 4: check it locally

Still in `frontend/`:

```bash
npm run lint
npm run typecheck
npm run build
npm start
```

Open http://localhost:3000 and check that:

- the home page shows three cards, with "Start here" on Software Engineer
- each card opens its track page
- http://localhost:3000/tracks/nope shows a 404 page

Stop the server with `Ctrl+C`. While editing, use `npm run dev` instead.

## Step 5: add the GitHub Actions checks

```bash
cd /Users/abehera/JobPrep/Interview/job-prep-app
mkdir -p .github/workflows
```

### `.gitignore` (done, at the repository root)

This file already exists. It covers everything outside the app; `frontend/.gitignore` covers the app itself.

### `.github/workflows/ci.yml` (new, at the repository root)

This only runs checks. Vercel does the deploying, so the workflow needs no secrets. `working-directory` makes every `run` command execute inside `frontend/`. It does not affect `uses` steps, so the npm cache needs its own path to the lockfile.

```yaml
name: CI

on:
  pull_request:
  push:
    branches: [main]

permissions:
  contents: read

defaults:
  run:
    working-directory: frontend

concurrency:
  group: ${{ github.workflow }}-${{ github.ref }}
  cancel-in-progress: ${{ github.event_name == 'pull_request' }}

jobs:
  checks:
    runs-on: ubuntu-latest
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 26
          cache: npm
          cache-dependency-path: frontend/package-lock.json
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run build
```

Keep the `push` trigger. Vercel waits for this check on `main` before it updates production (step 7).

Commit from the project root:

```bash
git add -A
git status --short
git commit -m "Add basic Next.js app and CI"
```

The list should not include `node_modules` or `.next`.

## Step 6: push to GitHub

Vercel imports the project from GitHub, so this comes first.

1. On GitHub, create a new **empty** repository named `job-prep-app`, with no README, licence or `.gitignore`.

2. Push. Replace `YOUR-USERNAME` first.

   ```bash
   cd /Users/abehera/JobPrep/Interview/job-prep-app
   git remote add origin https://github.com/YOUR-USERNAME/job-prep-app.git
   git push -u origin main
   ```

   If Git asks for a password, GitHub needs a personal access token instead, with permission to change **workflows** as well as contents. Alternatively, run `brew install gh` and `gh auth login`, then push again.

**Check:** in the repository's **Actions** tab, the `CI` run finishes with a green `checks` job. Fix any failure before going on.

## Step 7: set up Vercel in the browser

1. In the [Vercel dashboard](https://vercel.com/dashboard), choose **Create New > Project**.

2. Under **Import Git Repository**, find `job-prep-app` and click **Import**. If it is not listed, click **Adjust GitHub App Permissions** or **Configure GitHub App**, give Vercel access to this repository only, and save.

3. Before deploying, check these settings:

   | Setting | Value |
   |---|---|
   | Project name | `job-prep-app` |
   | Root Directory | Click **Edit** and select `frontend` |
   | Framework | Next.js, which should be detected once the root directory is set |
   | Build and install commands | Leave the defaults |
   | Environment variables | None |

4. Click **Deploy** and wait for it to finish.

   **Check:** open the production domain in a private browser window. The home page should load without signing in.

5. Make production wait for GitHub Actions. In the project, go to **Settings > Build and Deployment > Deployment Checks**, click **Add Checks**, choose **GitHub**, and select `checks`. This also needs automatic aliasing to be on in the production environment settings.

   From then on, if `checks` fails on `main`, Vercel still builds the deployment but does not move your production domain to it. Vercel's documentation describes this for custom domains. It does not say whether the free `.vercel.app` address is held back too, or which plans include the feature. Either way, only merge when `checks` is green; the rule in step 8 can enforce that.

## Step 8: test the pull request flow

1. Make a small change on a branch, such as editing a summary in `frontend/lib/tracks.ts`. Then, from the project root:

   ```bash
   git switch -c test-preview
   git commit -am "Test preview deployment"
   git push -u origin test-preview
   ```

2. Open a pull request on GitHub. The `checks` job runs, and Vercel adds a comment with a preview URL. The preview may ask you to sign in to Vercel; **Settings > Deployment Protection** controls that. Vercel builds previews without waiting for `checks`, so a preview can appear even when `checks` fails.

3. When `checks` passes, merge it and confirm the change reaches production.

4. Protect `main`: under **Settings > Rules > Rulesets**, create a ruleset for the default branch that requires a pull request and the `checks` status check. Do not require approvals if you work alone, because you cannot approve your own pull request. On GitHub's free plan, rulesets are enforced only for public repositories.

## If something goes wrong

| Problem | Likely cause and fix |
|---|---|
| The build reports that `dynamicParams` is not compatible with `cacheComponents` | `frontend/next.config.ts` still has the generated contents. Replace it as in step 3 |
| The workflow never starts | It is in `frontend/.github/`. Move it to `.github/workflows/` at the root |
| `setup-node` cannot find a lockfile | `cache-dependency-path` is missing or wrong |
| Vercel shows a 404 or cannot find Next.js | Root Directory is not `frontend`. Change it under **Settings > Build and Deployment**, then redeploy |
| `npm ci` fails in Actions | `frontend/package-lock.json` is missing or out of date. Run `npm install` in `frontend/` and commit it |
| Vercel does not deploy after a push | Check under **Settings > Git** that the repository is connected, and that Vercel's GitHub app has access to it |
| A merge does not reach production | `checks` failed or is still running on `main`. Fix the failure and push again |
| A bad version reached production | On the project overview, click **Instant Rollback** on the production tile. Then revert the commit on `main` |
| New merges stop reaching production after a rollback | Vercel turns off automatic promotion after a rollback. Click **Manage** on the production tile, select the newest good deployment and confirm |

## Finished when

- [ ] The three track pages work on the production URL
- [ ] An unknown track URL shows a 404
- [ ] A pull request runs `checks` and produces a preview
- [ ] A merge to `main` updates production after `checks` passes
- [ ] `legacy/` still holds the original course

**Next:** Phase 2 moves the 30-day course content into the app. Automated tests start there too, once there is content to test.
