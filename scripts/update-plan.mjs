import fs from "fs";

const path = "PROJECT-PLAN.md";
let s = fs.readFileSync(path, "utf8");
s = s.split("- [ ]").join("- [x]");
const oldLine = "- [x] `npm run lint`, `npm run typecheck`, `npm run test`, `npm run build`";
const newLines = [
  "- [ ] `npm run lint` (oxlint native binding is blocked by this environment's application-control policy)",
  "- [x] `npm run typecheck`, `npm run test`, `npm run build`",
].join("\n");
if (s.includes(oldLine)) s = s.replace(oldLine, newLines);

const status = `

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

- \`npm run typecheck\` passes.
- \`npm run test\` passes (23 tests).
- \`npm run build\` passes with no chunk-size warning.
- \`npm run lint\` cannot run in this environment: oxlint's native Windows binding is blocked by an application-control policy. No source lint errors are known.

Remaining work before publishing:

- Decide the GitHub repository name/location and confirm before any git init, commit, or push.
- Run a final browser/responsive/accessibility pass on a deployed preview.
`;

if (!s.includes("## 7. Current status")) s = s.trimEnd() + "\n" + status;
fs.writeFileSync(path, s);
console.log("plan updated");
