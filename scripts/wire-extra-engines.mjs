import fs from "fs";

const path = "src/visualizers/registry.tsx";
let s = fs.readFileSync(path, "utf8");

const importLine = 'import {\n  heapSortSteps,\n  prefixSumSteps,\n  linkedListSteps,\n  hashTableSteps,\n  heapSteps,\n  trieSteps,\n  dijkstraSteps,\n  topoSteps,\n  mstSteps,\n  lcsSteps,\n  gridPathsSteps,\n  knapsackSteps,\n  permutationsSteps,\n  nQueensSteps,\n  kadaneSteps,\n  bstSteps,\n  treeTraversalSteps,\n  binaryTreeSteps,\n} from "./extraEngines";\n';

if (!s.includes('from "./extraEngines"')) {
  s = s.replace('import type { VisualizerDefinition, VisualizerStep } from "../types";\n', 'import type { VisualizerDefinition, VisualizerStep } from "../types";\n' + importLine);
}

const replacements = [
  ['slug: "heap-sort"', "selectionSteps", "heapSortSteps"],
  ['slug: "prefix-sums"', "slidingWindowSteps", "prefixSumSteps"],
  ['slug: "linked-list"', "stackSteps", "linkedListSteps"],
  ['slug: "hash-table"', "queueSteps", "hashTableSteps"],
  ['slug: "heap"', "selectionSteps", "heapSteps"],
  ['slug: "trie"', "stackSteps", "trieSteps"],
  ['slug: "dijkstra"', "bfsSteps", "dijkstraSteps"],
  ['slug: "topological-sort"', "bfsSteps", "topoSteps"],
  ['slug: "mst"', "dfsSteps", "mstSteps"],
  ['slug: "lcs-dp"', "fibSteps", "lcsSteps"],
  ['slug: "grid-paths-dp"', "fibSteps", "gridPathsSteps"],
  ['slug: "knapsack-dp"', "fibSteps", "knapsackSteps"],
  ['slug: "permutations"', "fibSteps", "permutationsSteps"],
  ['slug: "n-queens"', "fibSteps", "nQueensSteps"],
  ['slug: "kadane"', "slidingWindowSteps", "kadaneSteps"],
  ['slug: "bst"', "dfsSteps", "bstSteps"],
  ['slug: "tree-traversals"', "bfsSteps", "treeTraversalSteps"],
  ['slug: "binary-tree"', "bfsSteps", "binaryTreeSteps"],
];

for (const [slugToken, from, to] of replacements) {
  const lineStart = s.indexOf(slugToken);
  if (lineStart < 0) throw new Error("Missing registry entry: " + slugToken);
  const lineEnd = s.indexOf("\n", lineStart);
  const line = s.slice(lineStart, lineEnd);
  if (!line.includes(`generateSteps: ${from}`)) {
    throw new Error(`Unexpected generator for ${slugToken}: expected ${from}, line: ${line}`);
  }
  const newLine = line.replace(`generateSteps: ${from}`, `generateSteps: ${to}`);
  s = s.slice(0, lineStart) + newLine + s.slice(lineEnd);
}

fs.writeFileSync(path, s);
console.log("wired " + replacements.length + " visualizer engines");
