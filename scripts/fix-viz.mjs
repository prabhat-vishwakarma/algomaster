import fs from 'fs';
let s = fs.readFileSync('src/visualizers/registry.tsx', 'utf8');
s = s.replace(
  `{ id: "v-merge", slug: "merge-sort", title: "Merge Sort", category: "Sorting", summary: "Divide and conquer: sort halves then merge.", complexity: { time: "O(n log n)", space: "O(n)" }, generateSteps: bubbleSteps },`,
  `{ id: "v-merge", slug: "merge-sort", title: "Merge Sort", category: "Sorting", summary: "Divide and conquer: sort halves then merge.", complexity: { time: "O(n log n)", space: "O(n)" }, generateSteps: mergeSortSteps },`
);
s = s.replace(
  `{ id: "v-quick", slug: "quick-sort", title: "Quick Sort", category: "Sorting", summary: "Partition around a pivot and recurse.", complexity: { time: "O(n log n) avg", space: "O(log n)" }, generateSteps: selectionSteps },`,
  `{ id: "v-quick", slug: "quick-sort", title: "Quick Sort", category: "Sorting", summary: "Partition around a pivot and recurse.", complexity: { time: "O(n log n) avg", space: "O(log n)" }, generateSteps: quickSortSteps },`
);
s = s.replace(
  `{ id: "v-subsets", slug: "subsets", title: "Subsets", category: "Recursion & Backtracking", summary: "Include/exclude decisions generate the power set.", complexity: { time: "O(n*2^n)", space: "O(n)" }, generateSteps: fibSteps },`,
  `{ id: "v-subsets", slug: "subsets", title: "Subsets", category: "Recursion & Backtracking", summary: "Include/exclude decisions generate the power set.", complexity: { time: "O(n*2^n)", space: "O(n)" }, generateSteps: subsetsSteps },`
);
fs.writeFileSync('src/visualizers/registry.tsx', s);
console.log('ok');