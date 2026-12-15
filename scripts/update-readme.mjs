import fs from "fs";

const path = "README.md";
let s = fs.readFileSync(path, "utf8");

const note = `

## Current status

- 142 curated problem entries, each with a real C++17 solution, concrete complexity, and an explanation.
- 36 visualizers with distinct step engines for sorting, searching, arrays, data structures, trees, graphs, recursion/backtracking, and DP.
- Search is loaded on demand, keeping the initial bundle small.
- Automated checks: \`npm run typecheck\`, \`npm run test\` (23 tests), and \`npm run build\` pass.
- \`npm run lint\` is currently blocked in some Windows environments because oxlint's native binding is denied by application-control policy. It can be run in CI or on another machine.

No repository has been initialized or pushed. Confirm the target GitHub repo name before deploying; set \`BASE_PATH\` to that repo name if it is a project page.
`;

if (!s.includes("## Current status")) s = s.trimEnd() + "\n" + note;
fs.writeFileSync(path, s);
console.log("readme updated");
