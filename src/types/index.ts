export type Difficulty = "Easy" | "Medium" | "Hard";

export type LanguageId =
  | "cpp17"
  | "python3"
  | "java17"
  | "javascript"
  | "c11"
  | "csharp";

export type ExecutionStatus =
  | "available"
  | "hosted-available"
  | "hosted-unconfigured"
  | "experimental"
  | "reference-only"
  | "unavailable";

export type ExecutionAdapterKind = "browser-worker" | "hosted-http" | "none";

export interface LanguageDefinition {
  id: LanguageId;
  label: string;
  version: string;
  editorMode: string;
  starterFile: string;
  status: ExecutionStatus;
  statusNote: string;
  adapter: ExecutionAdapterKind;
  hostedFallback: boolean;
}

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

export interface TopicExample {
  title: string;
  explanation: string;
  input?: string;
  output?: string;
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
  visualExplanation?: string;
  examples?: TopicExample[];
  implementations?: Partial<Record<LanguageId, string>>;
  practiceProblemIds?: string[];
}

export interface ProblemExample {
  input: string;
  output: string;
  explanation?: string;
}

export interface TestCase {
  id: string;
  stdin: string;
  expectedStdout: string;
  explanation?: string;
}

export interface VerifiedTag {
  value: string;
  sourceUrl: string;
  verifiedAt: string;
}

export interface ProblemVerification {
  by: string;
  at: string;
  checks: string[];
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
  subtopics?: string[];
  learningStage?: StageId;
  starterCodes?: Partial<Record<LanguageId, string>>;
  solutions?: Partial<Record<LanguageId, string>>;
  testCases?: TestCase[];
  companyTags?: VerifiedTag[];
  verified?: ProblemVerification;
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
  templates?: Partial<Record<LanguageId, string>>;
  subtopics?: string[];
  learningStage?: StageId;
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
  completedLessonIds: string[];
  watchedVideoIds: string[];
  savedVideoIds: string[];
  /** Code Games: total XP earned */
  gameXp?: number;
  /** Code Games: completed challenge IDs */
  gameCompletedIds?: string[];
  /** Code Games: attempts per challenge id */
  gameAttempts?: Record<string, number>;
  /** Code Games: earned badge IDs */
  gameBadges?: string[];
  updatedAt: string;
}

export interface WorkbenchState {
  version: 1;
  selectedLanguage: Partial<Record<string, LanguageId>>;
  drafts: Record<string, Partial<Record<LanguageId, string>>>;
  stdin: Record<string, string>;
  updatedAt: string;
}

export type ProgrammingLanguageId = "cpp" | "python" | "java" | "javascript" | "c" | "csharp";

export interface LanguageLessonVideoRef {
  title: string;
  channel: string;
  url: string;
  language?: string;
  difficulty?: string;
  note?: string;
}

export interface LanguageLesson {
  id: string;
  slug: string;
  languageId: ProgrammingLanguageId;
  level: 1 | 2 | 3 | 4 | 5;
  levelTitle:
    | "Fundamentals"
    | "Core Programming"
    | "Object-Oriented Programming"
    | "Data Structures"
    | "DSA Implementation";
  title: string;
  order: number;
  summary: string;
  theory: string;
  whyItExists: string;
  howItWorks: string;
  syntax: string;
  codeExample: string;
  output: string;
  explanation: string[];
  commonMistakes: string[];
  practiceExercises: string[];
  relatedDsaSlugs: string[];
  difficulty?: "Beginner" | "Intermediate" | "Advanced";
  practicalApplications?: string[];
  complexityNote?: string;
  videoResources?: LanguageLessonVideoRef[];
}

export interface LanguageTrack {
  id: ProgrammingLanguageId;
  title: string;
  shortDescription: string;
  runtimeNote: string;
}

export interface VideoResource {
  id: string;
  title: string;
  url: string;
  channel: string;
  topicIds: string[]; // DSA topic slugs or language ids like "lang:python"
  language: string; // programming language or "general"
  contentLanguage: "English" | "Hindi";
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  recommendationReason: string;
  type: "primary" | "alternative";
  verifiedAt: string; // YYYY-MM-DD
  learningStage?: StageId | "language";
}
