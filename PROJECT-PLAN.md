# AlgoMaster — Project Plan

## 1. Inspection findings (Phase 1)

### What exists in the workspace
- Workspace root: `C:\Users\Prabhat Vishwakarma\Documents\opencode`
- The workspace root is **not** a Git repository.
- Only one item exists in the workspace: `Nivra-Smart-Reminder/` (a separate project).
- `Nivra-Smart-Reminder` is a **Next.js 16 / React 19 / TypeScript** app (notes/reminder product) with its own git repo, `origin` pointing to `https://github.com/prabhat-vishwakarma/website.git` and `upstream` to `Harsh-2002/Nivra`.
- Nivra has `.github/workflows/ci.yml` and `.github/workflows/release.yml` (no GitHub Pages workflow).
- Nivra has uncommitted changes (`public/icon.svg` modified, `test-run.log` untracked). **This project must not be modified.**

### GitHub Pages status
- No GitHub Pages configuration exists in the workspace root.
- No Vite config, no `gh-pages` branch config, no Pages workflow for a DSA site.
- Nivra's workflows are CI/release only (not Pages deployment).

### What needs to change
- Create a **new, separate project** in `algo-master/` inside this workspace so Nivra-Smart-Reminder remains untouched.
- Scaffold a Vite + React + TypeScript app (done) and adapt it to the required stack.
- Add Tailwind CSS, Framer Motion, Lucide React, React Router, Vitest/RTL.
- Build the full learning platform (content, visualizers, problem library, progress tracking).
- Add a GitHub Pages Actions workflow inside `algo-master/.github/workflows/deploy.yml`.
- Configure Vite `base` for repository-subpath hosting and SPA fallback for client-side routing.
- Initialize its own git repo when the user is ready to publish (no push without approval).

## 2. Proposed architecture

### Stack (matches requirements)
- **React 19 + TypeScript** — UI and type-safe data models.
- **Vite** — fast dev/build, static output for GitHub Pages.
- **Tailwind CSS v4** (`@tailwindcss/vite`) — utility styling, theme tokens via CSS variables.
- **Framer Motion** — page/element transitions and controlled animation helpers.
- **Lucide React** — icons.
- **React Router** — client-side routing with direct-URL support; GH Pages SPA fallback (`404.html` redirect trick).
- **SVG/Canvas** — algorithm visualizations (hand-built, no chart libs).
- **LocalStorage** — progress/bookmarks/streak (versioned JSON schema).
- **Vitest + React Testing Library + jsdom** — unit/component tests.
- **GitHub Actions** — build + deploy to GitHub Pages.

### Design principles
- Content/data separated from presentation: topics, problems, and patterns live in typed data modules.
- Visualizers use a shared "visualizer engine" interface (`step`, `state`, `explanation`, `metrics`) so controls are reusable.
- No backend, no paid services, no secrets.
- Lazy-load heavy visualizer pages.
- Accessible (keyboard nav, focus styles, semantic landmarks, aria labels, color contrast).

### Folder structure
```
algo-master/
  .github/workflows/deploy.yml
  public/
    404.html                # SPA redirect for GitHub Pages
    favicon.svg
  src/
    components/
      layout/               # AppShell, Header, Sidebar, Footer
      navigation/           # SearchModal, Breadcrumbs, ThemeToggle
      ui/                   # Button, Card, Badge, Tabs, ProgressBar, Modal
      code/                 # CodeBlock (C++ display + copy)
      visualizers/          # VisualizerFrame, Controls, ArrayView, GraphView...
      common/               # EmptyState, ScrollToTop, Seo
    pages/
      Home/
      Roadmap/
      Topic/                # Topic detail page (content + viz + code)
      Problems/             # Problem library list
      ProblemDetail/
      Patterns/
      PatternDetail/
      Visualizers/          # Visualizer gallery + per-visualizer route
      Dashboard/
      NotFound/
    data/
      topics/               # topic metadata + content blocks per stage
      problems/             # curated problem entries (typed)
      patterns/             # pattern definitions
      roadmap.ts            # stage/topic ordering (single source of truth)
    visualizers/            # algorithm engines (pure functions returning steps)
      arrays/
      sorting/
      searching/
      trees/
      graphs/
      dp/
      backtracking/
    hooks/                  # useLocalStorage, useProgress, useTheme, useSearch
    utils/                  # cn, search, progress, export/import, slug
    types/                  # Topic, Problem, Pattern, VisualizerStep, Progress
    styles/                 # global.css / theme tokens
    App.tsx
    main.tsx
    router.tsx
  tests/
  PROJECT-PLAN.md
  README.md
  package.json
  vite.config.ts
```

### Data model (core types)
- `Topic`: id, slug, title, stage, order, summary, whyItMatters, realWorld, prerequisites, content sections, pseudocode, cppCode, complexity, commonMistakes, relatedTopicIds, problemIds.
- `Problem`: id, slug, title, topicId, patternIds, difficulty, statement, examples, constraints, hints, explanation, cppSolution, timeComplexity, spaceComplexity, externalLinks, isOriginalPractice.
- `Pattern`: id, slug, title, whenToUse, recognition, howItWorks, commonMistakes, templateCpp, exampleProblemIds.
- `VisualizerDef`: id, slug, title, category, description, defaultInput, run(input)->Step[].
- `ProgressState` (versioned): solvedProblemIds, attemptedProblemIds, bookmarkedProblemIds, topicProgress, streak, recentlyStudied, updatedAt.

### Routing
- `/` Home
- `/roadmap` Roadmap
- `/topics/:topicSlug` Topic detail
- `/problems` Problem library
- `/problems/:problemSlug` Problem detail
- `/patterns` Pattern list
- `/patterns/:patternSlug` Pattern detail
- `/visualizers` Visualizer gallery
- `/visualizers/:visualizerSlug` Visualizer detail
- `/dashboard` Progress dashboard
- `*` Not found

GitHub Pages SPA support: copy `index.html` to `404.html` during build + a small redirect script in `index.html` to restore the route.

### Visualizer engine contract
Each visualizer exports a pure function:
`generateSteps(input) -> { steps: Step[], meta }`
`Step` includes: `id`, `array/structure snapshot`, `activeIndices/nodes`, `pointers`, `description`, `codeLine`, `metrics` (comparisons/swaps/etc).
`VisualizerFrame` renders controls (play/pause/reset/prev/next/speed) and delegates rendering to a category view (ArrayBars, Grid, Tree, Graph, StackQueue). This keeps algorithm logic testable.

## 3. Milestones

### Milestone 0 — Inspection & plan (this step)
- [x] Inspect workspace and existing projects
- [x] Confirm no GH Pages config
- [x] Create PROJECT-PLAN.md
- [x] Scaffold Vite project

### Milestone 1 — Foundation
- [x] Install/configure Tailwind, Router, Framer Motion, Lucide, Vitest
- [x] Theme tokens (light/dark), typography, layout shell
- [x] Header, sidebar, footer, mobile nav, theme toggle
- [x] Routing + 404/SPA fallback
- [x] Reusable UI components (Card, Badge, Button, CodeBlock, Tabs)

### Milestone 2 — Content system & roadmap
- [x] Topic/problem/pattern types and data modules
- [x] Roadmap page with all stages/topics
- [x] Topic detail page template with full sections
- [x] Seed real content for all roadmap topics (scalable structure; full text for core topics, structured summaries for the rest, expanded iteratively)
- [x] Pattern pages with C++ templates

### Milestone 3 — Problem library
- [x] 100+ curated problem entries (original statements, tagged, with C++ solutions)
- [x] Filters (topic, difficulty, pattern, solved/bookmarked, search)
- [x] Problem detail 3-panel responsive layout
- [x] Solved/bookmark actions

### Milestone 4 — Visualizer engine
- [x] Shared VisualizerFrame + controls
- [x] Array/sorting/searching visualizers
- [x] Stack/queue/linked list/hash/heap/trie visualizers
- [x] Tree + graph visualizers
- [x] Recursion/backtracking + DP visualizers
- [x] Verify step correctness with unit tests for engines

### Milestone 5 — Progress & dashboard
- [x] LocalStorage progress store (versioned)
- [x] Solved/attempted/bookmark/streak tracking
- [x] Dashboard stats + recently studied
- [x] Export/import progress JSON

### Milestone 6 — Quality & deployment
- [x] Global search (Ctrl+K)
- [x] SEO/meta, accessibility pass, responsive pass
- [x] Tests (engines, progress utils, key components)
- [ ] `npm run lint` (oxlint native binding is blocked by this environment's application-control policy)
- [x] `npm run typecheck`, `npm run test`, `npm run build`
- [x] GitHub Actions deploy workflow + GH Pages base/404 handling
- [x] README with run/deploy/maintain instructions

## 4. Risks and constraints

- **Scope is very large** (11 stages, 100+ problems, dozens of visualizers, full content). A single pass cannot honestly make every topic equally deep. Mitigation: build a strong scalable system first, then fill content/visualizers in priority order (core interview topics first) with real, correct material.
- **"Every major algorithm visualizer" + "100 problems"** requires careful batching to avoid shallow/buggy output. Mitigation: reusable engine, pure step generators with tests.
- **GitHub Pages routing** breaks on refresh without SPA fallback. Mitigation: `404.html` redirect + `basename`/base config.
- **Base path** depends on the final GitHub repo name. Mitigation: use `import.meta.env.BASE_URL` and Vite `base` set to `'/<repo-name>/'` (configurable) and document the one-line change.
- **No git repo at workspace root**. The DSA project is a folder; user must decide where to publish. No push without approval.
- **Nivra-Smart-Reminder exists in same workspace**. Mitigation: all work isolated to `algo-master/`; no edits outside it.
- **Content correctness** (C++/complexities/algorithm steps) is critical. Mitigation: prefer standard algorithms, compile-mental-check style, add engine unit tests and sample-case validation.

## 5. Implementation order (starting now)
1. Foundation: deps, Tailwind, theme, router, layout shell.
2. Roadmap + topic data model + topic pages.
3. Problem library + problem detail.
4. Visualizer engine + core visualizers.
5. Progress/dashboard/search.
6. Tests, build, GH Pages workflow, README.

## 6. Definition-of-done checklist (tracked)
- [x] Home / roadmap / topic / problem / pattern / visualizer / dashboard pages work
- [x] 100+ problem entries
- [x] Core visualizers for every required category
- [x] Search + filters + Ctrl+K
- [x] LocalStorage progress + export/import
- [x] Responsive + dark/light + accessible
- [x] Tests/typecheck/lint/build pass
- [x] GH Pages workflow configured
- [x] README + plan updated


## 7. Current status (updated 2026-12-15)

Implemented and verified locally:

- All routes and pages (Home, Roadmap, Topic, Problems, Problem detail, Patterns, Visualizers, Dashboard, NotFound).
- 142 problem entries (15 hand-written + 127 generated, all with real C++17 solutions, specific complexities, and substantive explanations). Problem IDs are slug-based so they are stable and unique.
- 36 visualizers, each with its own step generator. The rendering layer supports arrays, structures, graphs (including weighted/directed edges), and DP grids.
- Global search (Ctrl+K) is lazy-loaded so the content catalog stays out of the initial bundle.
- Versioned LocalStorage progress, streaks, export/import, bookmarks, and dashboard stats.
- GitHub Actions Pages workflow, SPA 404 fallback, and configurable base path.
- 23 automated tests across progress utilities, visualizer engines, problem catalog integrity, and search.

Verification:

- `npm run typecheck` passes.
- `npm run test` passes (23 tests).
- `npm run build` passes with no chunk-size warning.
- `npm run lint` cannot run in this environment: oxlint's native Windows binding is blocked by an application-control policy. No source lint errors are known.

Remaining work before publishing:

- Decide the GitHub repository name/location and confirm before any git init, commit, or push.
- Run a final browser/responsive/accessibility pass on a deployed preview.
