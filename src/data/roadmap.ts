import type { Stage } from "../types";

export const stages: Stage[] = [
  {
    id: "fundamentals",
    order: 1,
    title: "Programming Fundamentals",
    description: "Build the foundation: how to measure efficiency, think recursively, and use math that shows up in algorithms.",
    color: "#0f766e",
  },
  {
    id: "arrays-strings",
    order: 2,
    title: "Arrays & Strings",
    description: "Master the most common interview building blocks: indexing, windows, pointers, and prefix techniques.",
    color: "#0284c7",
  },
  {
    id: "basic-data-structures",
    order: 3,
    title: "Basic Data Structures",
    description: "Learn the core containers that power real programs: lists, stacks, queues, hash tables, sets, and maps.",
    color: "#7c3aed",
  },
  {
    id: "sorting-searching",
    order: 4,
    title: "Sorting & Searching",
    description: "Understand how data is ordered and found efficiently, and when each algorithm shines.",
    color: "#ca8a04",
  },
  {
    id: "trees",
    order: 5,
    title: "Trees",
    description: "Model hierarchies and ranges with trees, traversals, BSTs, and balanced structures.",
    color: "#16a34a",
  },
  {
    id: "heaps-advanced",
    order: 6,
    title: "Heaps & Advanced Structures",
    description: "Use specialized structures for priority, prefix lookup, and dynamic connectivity.",
    color: "#ea580c",
  },
  {
    id: "graphs",
    order: 7,
    title: "Graphs",
    description: "Solve connectivity, shortest-path, ordering, and network problems on graph models.",
    color: "#dc2626",
  },
  {
    id: "backtracking",
    order: 8,
    title: "Backtracking",
    description: "Explore decision trees systematically to generate and constrain combinatorial solutions.",
    color: "#9333ea",
  },
  {
    id: "greedy",
    order: 9,
    title: "Greedy Algorithms",
    description: "Make locally optimal choices that lead to globally optimal solutions when the problem allows it.",
    color: "#0891b2",
  },
  {
    id: "dynamic-programming",
    order: 10,
    title: "Dynamic Programming",
    description: "Turn overlapping subproblems into fast solutions with memoization and tabulation.",
    color: "#4f46e5",
  },
  {
    id: "advanced",
    order: 11,
    title: "Advanced Algorithms",
    description: "Level up with bit tricks, monotonic structures, and powerful string/graph techniques.",
    color: "#be123c",
  },
];

export const stageById = Object.fromEntries(stages.map((s) => [s.id, s])) as Record<Stage["id"], Stage>;
