# Phase 1: basic app, GitHub Actions and Vercel

A step-by-step guide to follow yourself. The wider plan is in [nextjs-migration-plan.md](nextjs-migration-plan.md).

**At the end you will have** a small Next.js app with a home page and three track pages, live on Vercel. Every pull request gets a preview URL and every merge to `main` goes to production.

**Not in this phase:** the 30-day course itself. It is moved to `legacy/` and still opens from there; its card says "Coming soon" until Phase 2.

**What was tested:** steps 2 to 4 were run on a copy of this project on 2026-12-26. The app installed, linted, type-checked and built, and its pages loaded. Steps 5 to 8 need your GitHub and Vercel accounts, so they have not been run.

## Before you start

- Node 26 (`node -v`). You have it already.
- A GitHub account and a Vercel account.
- Git needs a name and email, and neither is set on this machine for this folder. Step 1 sets them.

Run every command from the project folder:

```bash
cd /Users/abehera/JobPrep/Interview/job-prep-app
```

## Step 1: save the original in git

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

## Step 2: create the Next.js app

The generator will not run in a folder that already has other files, so create the app next to the project and copy it in.

1. Generate and copy.

   ```bash
   mkdir -p ../scaffold
   npx create-next-app@16.5.3 ../scaffold/job-prep-app --ts --eslint --app --empty \
     --no-tailwind --no-src-dir --import-alias "@/*" --use-npm \
     --disable-git --skip-install --yes
   rsync -a --exclude node_modules --exclude .next ../scaffold/job-prep-app/ ./
   ```

2. Set the versions and scripts, then install.

   ```bash
   npm pkg set engines.node=26.x \
     scripts.lint="eslint ." \
     scripts.typecheck="next typegen && tsc --noEmit" \
     devDependencies.typescript=6.0.3 \
     devDependencies.@types/node=^26
   npm install
   ```

   - Keep TypeScript on 6.0.x. The lint setup does not support version 7 yet.
   - `ERESOLVE overriding peer dependency` warnings are expected. Some lint plugins do not list ESLint 10 yet, but linting works.

3. Once the install succeeds, you can delete `../scaffold`.

Keep the generated `AGENTS.md`. It holds notes for coding tools, and `next dev` adds it back if you remove it.

## Step 3: add the basic pages

Create the folders:

```bash
mkdir -p lib "app/tracks/[track]" .github/workflows
```

Then create or **replace the whole contents** of these files.

### `next.config.ts` (replace)

The generated file turns on Cache Components, which cannot be combined with the `dynamicParams` setting used on the track page.

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {};

export default nextConfig;
```

### `eslint.config.mjs` (replace)

This adds `legacy/` and `.vercel/` to the ignored folders.

```js
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores([
    ".next/**",
    ".vercel/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "legacy/**",
  ]),
]);

export default eslintConfig;
```

### `lib/tracks.ts` (new)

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

### `app/layout.tsx` (replace)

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

### `app/page.tsx` (replace)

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

### `app/tracks/[track]/page.tsx` (new)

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

### `app/globals.css` (new)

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

## Step 5: add the deployment files

### `vercel.json` (new)

This turns off Vercel's own Git deployments, so only GitHub Actions deploys.

```json
{
  "$schema": "https://openapi.vercel.sh/vercel.json",
  "framework": "nextjs",
  "git": { "deploymentEnabled": false }
}
```

### `.github/workflows/ci-cd.yml` (new)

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
    timeout-minutes: 10
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 26
          cache: npm
      - run: npm ci
      - run: npm run lint
      - run: npm run typecheck
      - run: npm run build

  deploy:
    needs: checks
    # Pull requests from forks cannot read secrets, so they are checked but not deployed.
    if: github.event_name == 'push' || github.event.pull_request.head.repo.full_name == github.repository
    runs-on: ubuntu-latest
    timeout-minutes: 10
    env:
      VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
      VERCEL_ORG_ID: ${{ secrets.VERCEL_ORG_ID }}
      VERCEL_PROJECT_ID: ${{ secrets.VERCEL_PROJECT_ID }}
    steps:
      - uses: actions/checkout@v7
      - uses: actions/setup-node@v7
        with:
          node-version: 26
          cache: npm
      - run: npm install --global vercel@69

      - name: Deploy preview
        if: github.event_name == 'pull_request'
        run: |
          vercel pull --yes --environment=preview --git-branch="$GITHUB_HEAD_REF"
          vercel build
          url=$(vercel deploy --prebuilt)
          echo "Preview: $url" >> "$GITHUB_STEP_SUMMARY"

      - name: Deploy production
        if: github.event_name == 'push'
        run: |
          vercel pull --yes --environment=production
          vercel build --prod
          url=$(vercel deploy --prebuilt --prod)
          echo "Production: $url" >> "$GITHUB_STEP_SUMMARY"
```

Commit, but **do not push yet**. The first push deploys, so the secrets must be in place first.

```bash
git add -A
git status
git commit -m "Add basic Next.js app and CI/CD"
```

`git status` should not list `node_modules`, `.next` or `.vercel`.

## Step 6: create the Vercel project

1. Install the CLI, sign in and link the folder.

   ```bash
   npm install --global vercel@69
   vercel login
   vercel link
   ```

   Choose to create a new project named `job-prep-app` and accept the detected settings. If it offers to connect a Git repository, decline; GitHub Actions does that job.

2. Show the two IDs you need next:

   ```bash
   cat .vercel/project.json
   ```

3. In the Vercel dashboard, open your account settings, then **Tokens**, and create a token. Limit it to the team that owns this project and set an expiry date. Copy it now, because it is shown only once.

Never commit the token or paste it into a file in this project.

## Step 7: create the GitHub repository and deploy

1. On GitHub, create a new **empty** repository named `job-prep-app`, with no README, licence or `.gitignore`.

2. In the repository, go to **Settings > Secrets and variables > Actions** and add three repository secrets:

   | Name | Value |
   |---|---|
   | `VERCEL_TOKEN` | The token from step 6 |
   | `VERCEL_ORG_ID` | `orgId` from `.vercel/project.json` |
   | `VERCEL_PROJECT_ID` | `projectId` from `.vercel/project.json` |

3. Push. Replace `YOUR-USERNAME` first.

   ```bash
   git remote add origin https://github.com/YOUR-USERNAME/job-prep-app.git
   git push -u origin main
   ```

   If Git asks for a password, GitHub needs a personal access token instead, with permission to change **workflows** as well as contents. Alternatively, run `brew install gh` and `gh auth login`, then push again.

4. Open the **Actions** tab. `checks` runs first, then `deploy`. The production URL appears in the run summary.

**Check:** open your project's production domain, shown in the Vercel dashboard, in a private browser window. The home page should load without signing in.

## Step 8: test the pull request flow

1. Make a small change on a branch, such as editing a summary in `lib/tracks.ts`.

   ```bash
   git switch -c test-preview
   git commit -am "Test preview deployment"
   git push -u origin test-preview
   ```

2. Open a pull request on GitHub. When the run finishes, its summary shows a preview URL. Vercel may ask you to sign in to view previews; that is its default protection.

3. Merge it and confirm the change reaches production.

4. Protect `main`: under **Settings > Rules > Rulesets**, create a ruleset for the default branch that requires a pull request and the `checks` status check. Do not require approvals if you work alone, because you cannot approve your own pull request. On GitHub's free plan, rulesets are enforced only for public repositories.

## If something goes wrong

| Problem | Likely cause and fix |
|---|---|
| `create-next-app` says the path is not writable | `../scaffold` does not exist. Run the `mkdir` command in step 2 |
| The build reports that `dynamicParams` is not compatible with `cacheComponents` | `next.config.ts` still has the generated contents. Replace it as in step 3 |
| Lint reports problems in `lessons.js` | `legacy/**` is missing from `eslint.config.mjs` |
| `npm ci` fails in Actions | `package-lock.json` is missing or out of date. Run `npm install` and commit it |
| `deploy` fails with a token or project error | A secret is missing, misspelled or expired, or the token belongs to a different team |
| Each push deploys twice | `vercel.json` was not committed, or `deploymentEnabled` is not `false` |
| A bad version reached production | Run `vercel rollback <previous-deployment-url>`, then revert the commit on `main` |

## Finished when

- [ ] The three track pages work on the production URL
- [ ] An unknown track URL shows a 404
- [ ] A pull request runs `checks` and produces a preview
- [ ] A merge to `main` updates production
- [ ] `legacy/` still holds the original course

**Next:** Phase 2 moves the 30-day course content into the app. Automated tests start there too, once there is content to test.
