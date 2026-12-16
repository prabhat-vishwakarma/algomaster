import type { GameId } from "./types";

interface BaseChallenge {
  id: string;
  gameId: GameId;
  title: string;
  difficulty: 1 | 2 | 3 | 4 | 5;
  explanation: string;
  steps: string[];
  hints: string[];
  relatedTopicSlug?: string;
}

export interface ChoiceChallenge extends BaseChallenge {
  kind: "choice";
  code?: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  language?: string;
}

export interface ArrangeChallenge extends BaseChallenge {
  kind: "arrange";
  prompt: string;
  items: string[];
  correctOrder: number[]; // indices into items, in correct execution order
}

export type Challenge = ChoiceChallenge | ArrangeChallenge;

export const challenges: Challenge[] = [
  // Predict the Output
  {
    id: "po-js-1", kind: "choice", gameId: "predict-output", title: "Array index", difficulty: 1,
    language: "javascript", prompt: "What is printed?",
    code: "const a = [10, 20, 30];\nconsole.log(a[1]);",
    options: ["10", "20", "30", "undefined"], correctIndex: 1,
    explanation: "Array indices start at 0, so a[1] is the second element: 20.",
    steps: ["a[0]=10, a[1]=20, a[2]=30.", "a[1] prints 20."],
    hints: ["Indices start from zero."], relatedTopicSlug: "arrays",
  },
  {
    id: "po-py-1", kind: "choice", gameId: "predict-output", title: "Simple loop", difficulty: 1,
    language: "python", prompt: "What is printed?",
    code: "for i in range(3):\n    print(i)",
    options: ["0 1 2", "1 2 3", "0 1 2 3", "1 2"], correctIndex: 0,
    explanation: "range(3) produces 0, 1, 2; the loop prints each on a new line.",
    steps: ["range(3) gives 0,1,2.", "Each value is printed."],
    hints: ["Python range stops before the upper bound."],
  },
  {
    id: "po-cpp-1", kind: "choice", gameId: "predict-output", title: "Integer division", difficulty: 2,
    language: "cpp", prompt: "What is printed?",
    code: "#include <iostream>\nusing namespace std;\nint main(){ int a=7,b=2; cout << a/b; return 0; }",
    options: ["3.5", "3", "4", "Error"], correctIndex: 1,
    explanation: "Both operands are int, so C++ uses integer division: 7/2 is 3.",
    steps: ["a and b are int.", "7/2 with integer division = 3."],
    hints: ["Integer division discards the fractional part."],
  },

  // Fix the Bug
  {
    id: "fb-js-1", kind: "choice", gameId: "fix-the-bug", title: "Off-by-one loop", difficulty: 2,
    language: "javascript", prompt: "Which line fixes the bug?",
    code: "const a = [1, 2, 3];\nfor (let i = 1; i <= a.length; i++) {\n  console.log(a[i]);\n}",
    options: ["Start i at 0 and use i < a.length", "Use i <= a.length - 1", "Change a[i] to a[i+1]", "No bug"], correctIndex: 0,
    explanation: "i=1 skips index 0, and i=a.length prints undefined. Start at 0 and stop before length.",
    steps: ["Array indices are 0..length-1.", "The loop should run i=0,1,2."],
    hints: ["The first valid index is 0.", "The last valid index is length-1."], relatedTopicSlug: "arrays",
  },
  {
    id: "fb-py-1", kind: "choice", gameId: "fix-the-bug", title: "Mutable default argument", difficulty: 4,
    language: "python", prompt: "Which fix avoids shared state?",
    code: "def add(x, items=[]):\n    items.append(x)\n    return items",
    options: ["Use items=None and create a new list inside", "Use a tuple default", "Use global items", "No bug"], correctIndex: 0,
    explanation: "Default arguments are created once in Python. Using None creates a fresh list each call.",
    steps: ["The default list is shared across calls.", "None sentinel creates a new list per call."],
    hints: ["Defaults are evaluated at function definition time."],
  },

  // Complete the Code
  {
    id: "cc-py-1", kind: "choice", gameId: "complete-the-code", title: "Complete sum", difficulty: 1,
    language: "python", prompt: "Fill the missing line to sum all numbers:",
    code: "def total(nums):\n    result = 0\n    for n in nums:\n        ____\n    return result",
    options: ["result = result + n", "result = n", "return n", "nums.append(n)"], correctIndex: 0,
    explanation: "result = result + n accumulates each value into the running total.",
    steps: ["Start result at 0.", "Add each n to result."],
    hints: ["You need a running total."], relatedTopicSlug: "arrays",
  },
  {
    id: "cc-js-1", kind: "choice", gameId: "complete-the-code", title: "Complete max", difficulty: 2,
    language: "javascript", prompt: "Fill the comparison:",
    code: "function maxOf(a) {\n  let best = a[0];\n  for (const x of a) {\n    if (____) best = x;\n  }\n  return best;\n}",
    options: ["x > best", "x < best", "x === best", "best > x"], correctIndex: 0,
    explanation: "To find the maximum, update best whenever the current value is greater.",
    steps: ["best starts as first element.", "If x is greater than best, replace it."],
    hints: ["Think of 'greater than'."], relatedTopicSlug: "arrays",
  },

  // Arrange the Algorithm
  {
    id: "aa-binary-1", kind: "arrange", gameId: "arrange-algorithm", title: "Binary Search steps", difficulty: 2,
    prompt: "Put binary search steps in the correct order.",
    explanation: "Binary search repeatedly compares the middle element with the target and halves the search range.",
    steps: ["Compare middle with target.", "Repeat until low > high.", "Set low=0, high=n-1.", "If middle < target, move low.", "If middle > target, move high.", "Return index if equal."],
    hints: ["Initialize first, then loop, then return."], relatedTopicSlug: "binary-search",
    items: ["Return index if equal", "Repeat until low > high", "Set low=0, high=n-1", "If middle < target, move low", "Compare middle with target", "If middle > target, move high"],
    correctOrder: [2, 4, 0, 3, 5, 1],
  },
  {
    id: "aa-bfs-1", kind: "arrange", gameId: "arrange-algorithm", title: "BFS steps", difficulty: 3,
    prompt: "Put breadth-first search steps in order.",
    explanation: "BFS uses a queue: visit a node, then enqueue all unvisited neighbours.",
    steps: ["Dequeue the front node.", "Enqueue unvisited neighbours.", "Mark start as visited and enqueue it.", "Repeat until queue is empty."],
    hints: ["A queue processes nodes in arrival order."], relatedTopicSlug: "graphs",
    items: ["Repeat until queue is empty", "Enqueue unvisited neighbours", "Dequeue the front node", "Mark start as visited and enqueue it"],
    correctOrder: [3, 2, 1, 0],
  },

  // Data Structure Challenge
  {
    id: "ds-stack-1", kind: "choice", gameId: "data-structure-challenge", title: "Stack after operations", difficulty: 1,
    prompt: "Stack after push(1), push(2), pop(), push(3). Bottom to top?",
    code: "push(1) -> push(2) -> pop() -> push(3)",
    options: ["[1]", "[1, 3]", "[3, 1]", "[]"], correctIndex: 1,
    explanation: "push(1), push(2) leaves [1,2]. pop removes 2. push(3) leaves [1,3].",
    steps: ["Start empty.", "After pushes: [1,2].", "After pop: [1].", "After push(3): [1,3]."],
    hints: ["Stack is last-in, first-out."], relatedTopicSlug: "stacks",
  },
  {
    id: "ds-queue-1", kind: "choice", gameId: "data-structure-challenge", title: "Queue front", difficulty: 1,
    prompt: "After enqueue(A), enqueue(B), dequeue(), enqueue(C), what is the front?",
    code: "enqueue(A) -> enqueue(B) -> dequeue() -> enqueue(C)",
    options: ["A", "B", "C", "empty"], correctIndex: 1,
    explanation: "dequeue removes A; B becomes front; C is added at the back.",
    steps: ["Queue: [A].", "Queue: [A,B].", "dequeue removes A -> [B].", "enqueue(C) -> [B,C]."],
    hints: ["Queue is first-in, first-out."], relatedTopicSlug: "queues",
  },

  // Algorithm Detective
  {
    id: "ad-sorted-1", kind: "choice", gameId: "algorithm-detective", title: "Find in sorted array", difficulty: 2,
    prompt: "Find a target in a sorted array. Best pattern?",
    options: ["Binary Search", "Linear Search", "BFS", "Dynamic Programming"], correctIndex: 0,
    explanation: "Sorted data allows binary search in O(log n); linear search is O(n).",
    steps: ["Sorted input enables comparing with middle.", "Each step halves the search space."],
    hints: ["Use the sorted property."], relatedTopicSlug: "binary-search",
  },
  {
    id: "ad-substring-1", kind: "choice", gameId: "algorithm-detective", title: "Longest substring", difficulty: 4,
    prompt: "Longest substring with no repeating characters. Best pattern?",
    options: ["Sliding Window", "Binary Search", "Heap", "DFS"], correctIndex: 0,
    explanation: "A sliding window with a hashmap tracks the current unique-character window in O(n).",
    steps: ["Maintain a window [left,right].", "Expand right; shrink left on duplicates."],
    hints: ["Think of a moving range over the string."], relatedTopicSlug: "sliding-window",
  },
];

export function challengesForGame(gameId: GameId): Challenge[] {
  return challenges.filter((c) => c.gameId === gameId);
}
