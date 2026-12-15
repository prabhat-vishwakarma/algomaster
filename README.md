# AlgoMaster

AlgoMaster is a free, open-source Data Structures and Algorithms learning platform built with React, TypeScript, and Vite.

It includes:
- A beginner-to-advanced DSA roadmap
- Topic explanations with C++ examples
- A searchable problem library
- Pattern guides with C++ templates
- Interactive algorithm visualizers
- Local progress tracking (no account required)

## Tech stack

- React + TypeScript + Vite
- Tailwind CSS
- Framer Motion
- Lucide React
- React Router
- Vitest + React Testing Library

## Run locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
npm run preview
```

## Test / quality checks

```bash
npm run typecheck
npm run lint
npm run test
npm run build
```

## GitHub Pages deployment

This project is configured as a static site and includes a GitHub Actions workflow at `.github/workflows/deploy.yml`.

### One-time GitHub setup
1. Push the repository to GitHub (default branch: `main`).
2. In GitHub, go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Push to `main` (or run the workflow manually) to deploy.

### Base path
The Vite base path is controlled by `BASE_PATH`.

- Local dev / custom domain: `/` (default)
- GitHub project pages: `/<repo-name>/`

The deploy workflow sets:
`BASE_PATH=/${{ github.event.repository.name }}/`

If you deploy under a different repo name or path, update `BASE_PATH` accordingly.

## Project structure

- `src/data/topics/` — roadmap topics and learning content
- `src/data/problems/` — problem library entries
- `src/data/patterns/` — DSA pattern guides
- `src/visualizers/` — visualizer step engines
- `src/components/` — UI and layout components
- `src/pages/` — route pages
- `src/hooks/` — theme/progress hooks

## Progress storage

Progress is saved in browser LocalStorage (`algomaster_progress_v1`). You can export/import progress JSON from the Dashboard.

## Notes

- No backend, no paid services, no API keys.
- External practice links are optional references to public platforms.
- AlgoMaster is original content; it is not affiliated with NeetCode or MLU-Explain.


## Current status

- **Live site:** https://prabhat-vishwakarma.github.io/algomaster/
- **Repository:** https://github.com/prabhat-vishwakarma/algomaster
- 142 curated problem entries, each with a real C++17 solution, concrete complexity, and an explanation.
- 36 visualizers with distinct step engines for sorting, searching, arrays, data structures, trees, graphs, recursion/backtracking, and DP.
- Search is loaded on demand, keeping the initial bundle small.
- Automated checks: `npm run typecheck`, `npm run test` (23 tests), and `npm run build` pass.
- `npm run lint` is currently blocked in some Windows environments because oxlint's native binding is denied by application-control policy. It can be run in CI or on another machine.

No repository has been initialized or pushed. Confirm the target GitHub repo name before deploying; set `BASE_PATH` to that repo name if it is a project page.
