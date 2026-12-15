export type Difficulty = "Easy" | "Medium" | "Hard";

export type StageId =
  | "fundamentals"
  | "arrays-strings"
  | "basic-data-structures"
  | "sorting-searching"
  | "trees"
  | "heaps-advanced"
  | "graphs"
  | "backtracking"
  | "greedy"
  | "dynamic-programming"
  | "advanced";

export interface Stage {
  id: StageId;
  order: number;
  title: string;
  description: string;
  color: string;
}

export interface TopicSection {
  heading: string;
  body: string;
  bullets?: string[];
  code?: string;
}

export interface Topic {
  id: string;
  slug: string;
  title: string;
  stageId: StageId;
  order: number;
  summary: string;
  whyItMatters: string;
  realWorld: string[];
  prerequisites: string[];
  sections: TopicSection[];
  pseudocode: string;
  cppCode: string;
  timeComplexity: string;
  spaceComplexity: string;
  commonMistakes: string[];
  interviewTips: string[];
  relatedTopicSlugs: string[];
  problemIds: string[];
  visualizerSlug?: string;
}

export interface ProblemExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface Problem {
  id: string;
  slug: string;
  title: string;
  topicSlugs: string[];
  patternSlugs: string[];
  difficulty: Difficulty;
  statement: string;
  examples: ProblemExample[];
  constraints: string[];
  hints: string[];
  explanation: string;
  cppSolution: string;
  timeComplexity: string;
  spaceComplexity: string;
  externalLinks: { label: string; url: string }[];
  isOriginalPractice: boolean;
}

export interface Pattern {
  id: string;
  slug: string;
  title: string;
  summary: string;
  whenToUse: string[];
  howToRecognize: string[];
  howItWorks: string;
  commonMistakes: string[];
  templateCpp: string;
  exampleProblemIds: string[];
  relatedTopicSlugs: string[];
}

export interface VisualizerStep {
  id: string;
  description: string;
  // Generic payloads used by different visualizer views.
  array?: number[];
  secondaryArray?: number[];
  activeIndices?: number[];
  comparedIndices?: number[];
  sortedIndices?: number[];
  pointers?: Record<string, number>;
  // For trees/graphs/structures rendered as nodes/edges.
  nodes?: VizNode[];
  edges?: VizEdge[];
  activeNodeIds?: string[];
  visitedNodeIds?: string[];
  // Stack/queue/list values
  structureValues?: (string | number)[];
  structureLabel?: string;
  // Grid/DP table
  grid?: (number | string)[][];
  activeCell?: [number, number];
  highlightedCells?: [number, number][];
  // Code highlight
  codeLine?: number;
  // Metrics
  metrics?: Record<string, number | string>;
  message?: string;
}

export interface VizNode {
  id: string;
  label: string;
  x: number;
  y: number;
  state?: "default" | "active" | "visited" | "found" | "path" | "frontier";
}

export interface VizEdge {
  from: string;
  to: string;
  label?: string;
  directed?: boolean;
  state?: "default" | "active" | "visited" | "path";
}

export interface VisualizerDefinition {
  id: string;
  slug: string;
  title: string;
  category:
    | "Arrays"
    | "Sorting"
    | "Searching"
    | "Data Structures"
    | "Trees"
    | "Graphs"
    | "Recursion & Backtracking"
    | "Dynamic Programming";
  summary: string;
  complexity: { time: string; space: string };
  defaultInput?: unknown;
  generateSteps: (input?: unknown) => VisualizerStep[];
}

export interface ProgressState {
  version: 1;
  solvedProblemIds: string[];
  attemptedProblemIds: string[];
  bookmarkedProblemIds: string[];
  completedTopicSlugs: string[];
  recentlyStudiedSlugs: string[];
  streak: {
    lastStudyDate: string | null; // YYYY-MM-DD
    count: number;
  };
  updatedAt: string;
}
