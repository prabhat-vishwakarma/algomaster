export type GameId =
  | "predict-output"
  | "fix-the-bug"
  | "complete-the-code"
  | "arrange-algorithm"
  | "data-structure-challenge"
  | "algorithm-detective";

export interface GameMeta {
  id: GameId;
  title: string;
  description: string;
  howToPlay: string[];
}

export interface PredictOutputQuestion {
  id: string;
  gameId: "predict-output";
  title: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  language: "cpp" | "python" | "java" | "javascript" | "c" | "csharp";
  code: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  stepByStep: string[];
  relatedTopicSlug?: string;
}

export type GameChallenge = PredictOutputQuestion;

export const GAMES_META: GameMeta[] = [
  {
    id: "predict-output",
    title: "Predict the Output",
    description: "Read a short snippet and predict what it prints. Explanations come after you answer.",
    howToPlay: [
      "Read the code snippet carefully.",
      "Choose the output you think is correct.",
      "Submit to see the explanation and step-by-step reasoning.",
      "Use hints if you are stuck, then try again.",
    ],
  },
  {
    id: "fix-the-bug",
    title: "Fix the Bug",
    description: "Find and understand mistakes in small programs.",
    howToPlay: ["Identify the bug.", "Learn why it fails.", "Review the corrected solution."],
  },
  {
    id: "complete-the-code",
    title: "Complete the Code",
    description: "Fill in missing parts of a program with guided choices.",
    howToPlay: ["Read the partial code.", "Fill the blanks.", "Check your answer and read the explanation."],
  },
  {
    id: "arrange-algorithm",
    title: "Arrange the Algorithm",
    description: "Order shuffled steps of common algorithms.",
    howToPlay: ["Reorder steps into the correct sequence.", "Submit and review the correct order."],
  },
  {
    id: "data-structure-challenge",
    title: "Data Structure Challenge",
    description: "Predict states of stacks, queues, and more.",
    howToPlay: ["Read the operations.", "Predict the result/state.", "Check the explanation."],
  },
  {
    id: "algorithm-detective",
    title: "Algorithm Detective",
    description: "Pick the best approach for a problem and justify it.",
    howToPlay: ["Read the problem.", "Choose the best pattern/algorithm.", "Learn why it fits best."],
  },
];
