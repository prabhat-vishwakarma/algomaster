import type { CodeSample } from "../../components/code/CodeComparison";
import type { GameId } from "./types";

const sumLoop: CodeSample[] = [
  { languageId: "cpp17", code: `int sum(const int a[], int n) {\n  int total = 0;\n  for (int i = 0; i < n; ++i) total += a[i];\n  return total;\n}` },
  { languageId: "python3", code: `def total(nums):\n    result = 0\n    for n in nums:\n        result += n\n    return result` },
  { languageId: "java17", code: `static int sum(int[] a) {\n  int total = 0;\n  for (int x : a) total += x;\n  return total;\n}` },
  { languageId: "javascript", code: `function sum(a) {\n  let total = 0;\n  for (const x of a) total += x;\n  return total;\n}` },
  { languageId: "c11", code: `int sum(int a[], int n) {\n  int total = 0;\n  for (int i = 0; i < n; ++i) total += a[i];\n  return total;\n}` },
  { languageId: "csharp", code: `static int Sum(int[] a) {\n  int total = 0;\n  foreach (var x in a) total += x;\n  return total;\n}` },
];

const binarySearch: CodeSample[] = [
  { languageId: "cpp17", code: `int binarySearch(const int a[], int n, int target) {\n  int lo = 0, hi = n - 1;\n  while (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (a[mid] == target) return mid;\n    if (a[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}` },
  { languageId: "python3", code: `def binary_search(a, target):\n    lo, hi = 0, len(a) - 1\n    while lo <= hi:\n        mid = (lo + hi) // 2\n        if a[mid] == target: return mid\n        if a[mid] < target: lo = mid + 1\n        else: hi = mid - 1\n    return -1` },
  { languageId: "java17", code: `static int binarySearch(int[] a, int target) {\n  int lo = 0, hi = a.length - 1;\n  while (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (a[mid] == target) return mid;\n    if (a[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}` },
  { languageId: "javascript", code: `function binarySearch(a, target) {\n  let lo = 0, hi = a.length - 1;\n  while (lo <= hi) {\n    const mid = Math.floor((lo + hi) / 2);\n    if (a[mid] === target) return mid;\n    if (a[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}` },
  { languageId: "c11", code: `int binary_search(int a[], int n, int target) {\n  int lo = 0, hi = n - 1;\n  while (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (a[mid] == target) return mid;\n    if (a[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}` },
  { languageId: "csharp", code: `static int BinarySearch(int[] a, int target) {\n  int lo = 0, hi = a.Length - 1;\n  while (lo <= hi) {\n    int mid = lo + (hi - lo) / 2;\n    if (a[mid] == target) return mid;\n    if (a[mid] < target) lo = mid + 1;\n    else hi = mid - 1;\n  }\n  return -1;\n}` },
];

export const codeSamplesByGame: Partial<Record<GameId, CodeSample[]>> = {
  "predict-output": sumLoop,
  "fix-the-bug": sumLoop,
  "complete-the-code": sumLoop,
  "arrange-algorithm": binarySearch,
  "data-structure-challenge": sumLoop,
  "algorithm-detective": binarySearch,
};
