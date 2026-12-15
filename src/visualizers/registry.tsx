import type { VisualizerDefinition, VisualizerStep } from "../types";
import {
  heapSortSteps,
  prefixSumSteps,
  linkedListSteps,
  hashTableSteps,
  heapSteps,
  trieSteps,
  dijkstraSteps,
  topoSteps,
  mstSteps,
  lcsSteps,
  gridPathsSteps,
  knapsackSteps,
  permutationsSteps,
  nQueensSteps,
  kadaneSteps,
  bstSteps,
  treeTraversalSteps,
  binaryTreeSteps,
} from "./extraEngines";

function clampArr(input: unknown, fallback: number[]) {
  if (Array.isArray(input) && input.every((x) => typeof x === "number")) return input.slice(0, 20);
  if (typeof input === "string") {
    const nums = input.split(/[\s,]+/).map(Number).filter((n) => Number.isFinite(n)).slice(0, 20);
    if (nums.length) return nums;
  }
  return fallback;
}

function makeArrayStep(id: string, array: number[], description: string, extra: Partial<VisualizerStep> = {}): VisualizerStep {
  return { id, array: [...array], description, ...extra };
}

function bubbleSteps(input?: unknown): VisualizerStep[] {
  const arr = clampArr(input, [5, 1, 4, 2, 8]);
  const steps: VisualizerStep[] = [makeArrayStep("s0", arr, "Initial array. Bubble sort will compare adjacent elements and swap when out of order.", { metrics: { comparisons: 0, swaps: 0 } })];
  let comparisons = 0, swaps = 0;
  const a = [...arr];
  for (let i = 0; i < a.length - 1; i++) {
    let swapped = false;
    for (let j = 0; j < a.length - 1 - i; j++) {
      comparisons++;
      steps.push(makeArrayStep(`c-${i}-${j}`, a, `Compare a[${j}]=${a[j]} and a[${j + 1}]=${a[j + 1]}.`, { comparedIndices: [j, j + 1], sortedIndices: Array.from({ length: i }, (_, k) => a.length - 1 - k), metrics: { comparisons, swaps, pass: i + 1 } }));
      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        swaps++; swapped = true;
        steps.push(makeArrayStep(`sw-${i}-${j}`, a, `Swap because ${a[j + 1]} > ${a[j]}.`, { activeIndices: [j, j + 1], sortedIndices: Array.from({ length: i }, (_, k) => a.length - 1 - k), metrics: { comparisons, swaps, pass: i + 1 } }));
      }
    }
    steps.push(makeArrayStep(`end-${i}`, a, swapped ? `End of pass ${i + 1}. Largest remaining element bubbled to position ${a.length - 1 - i}.` : `No swaps in pass ${i + 1}. Array is already sorted.`, { sortedIndices: Array.from({ length: i + 1 }, (_, k) => a.length - 1 - k), metrics: { comparisons, swaps, pass: i + 1 } }));
    if (!swapped) break;
  }
  steps.push(makeArrayStep("done", a, "Array is fully sorted.", { sortedIndices: a.map((_, i) => i), metrics: { comparisons, swaps } }));
  return steps;
}

function selectionSteps(input?: unknown): VisualizerStep[] {
  const arr = clampArr(input, [64, 25, 12, 22, 11]);
  const a = [...arr]; const steps: VisualizerStep[] = [makeArrayStep("s0", a, "Initial array. Selection sort finds the minimum in the unsorted part and places it at the front.", { metrics: { comparisons: 0, swaps: 0 } })];
  let comparisons = 0, swaps = 0;
  for (let i = 0; i < a.length - 1; i++) {
    let minIdx = i;
    steps.push(makeArrayStep(`start-${i}`, a, `Start pass ${i + 1}. Assume min is index ${i} (value ${a[i]}).`, { activeIndices: [i], sortedIndices: Array.from({ length: i }, (_, k) => k), metrics: { comparisons, swaps } }));
    for (let j = i + 1; j < a.length; j++) {
      comparisons++;
      steps.push(makeArrayStep(`cmp-${i}-${j}`, a, `Compare current min a[${minIdx}]=${a[minIdx]} with a[${j}]=${a[j]}.`, { comparedIndices: [minIdx, j], sortedIndices: Array.from({ length: i }, (_, k) => k), metrics: { comparisons, swaps } }));
      if (a[j] < a[minIdx]) { minIdx = j; steps.push(makeArrayStep(`min-${i}-${j}`, a, `New minimum found at index ${j} (value ${a[j]}).`, { activeIndices: [minIdx], sortedIndices: Array.from({ length: i }, (_, k) => k), metrics: { comparisons, swaps } })); }
    }
    if (minIdx !== i) { [a[i], a[minIdx]] = [a[minIdx], a[i]]; swaps++; steps.push(makeArrayStep(`swap-${i}`, a, `Swap index ${i} and ${minIdx}.`, { activeIndices: [i, minIdx], sortedIndices: Array.from({ length: i }, (_, k) => k), metrics: { comparisons, swaps } })); }
    else { steps.push(makeArrayStep(`noswap-${i}`, a, `Index ${i} is already the minimum; no swap needed.`, { activeIndices: [i], sortedIndices: Array.from({ length: i }, (_, k) => k), metrics: { comparisons, swaps } })); }
  }
  steps.push(makeArrayStep("done", a, "Array is fully sorted.", { sortedIndices: a.map((_, i) => i), metrics: { comparisons, swaps } }));
  return steps;
}

function insertionSteps(input?: unknown): VisualizerStep[] {
  const arr = clampArr(input, [9, 5, 1, 4, 3]);
  const a = [...arr]; const steps: VisualizerStep[] = [makeArrayStep("s0", a, "Initial array. Insertion sort grows a sorted prefix by inserting each new element.", { sortedIndices: [0], metrics: { comparisons: 0, shifts: 0 } })];
  let comparisons = 0, shifts = 0;
  for (let i = 1; i < a.length; i++) {
    const key = a[i]; let j = i - 1;
    steps.push(makeArrayStep(`key-${i}`, a, `Pick key = a[${i}] = ${key}. Insert it into the sorted left side.`, { activeIndices: [i], sortedIndices: Array.from({ length: i }, (_, k) => k), metrics: { comparisons, shifts } }));
    while (j >= 0 && a[j] > key) {
      comparisons++;
      a[j + 1] = a[j]; shifts++;
      steps.push(makeArrayStep(`shift-${i}-${j}`, a, `a[${j}]=${a[j]} > ${key}, shift it right.`, { comparedIndices: [j, j + 1], sortedIndices: Array.from({ length: i }, (_, k) => k), metrics: { comparisons, shifts } }));
      j--;
    }
    if (j >= 0) comparisons++;
    a[j + 1] = key;
    steps.push(makeArrayStep(`place-${i}`, a, `Place key ${key} at index ${j + 1}.`, { activeIndices: [j + 1], sortedIndices: Array.from({ length: i + 1 }, (_, k) => k), metrics: { comparisons, shifts } }));
  }
  steps.push(makeArrayStep("done", a, "Array is fully sorted.", { sortedIndices: a.map((_, i) => i), metrics: { comparisons, shifts } }));
  return steps;
}

function binarySearchSteps(input?: unknown): VisualizerStep[] {
  let arr = clampArr(input, [1, 3, 5, 7, 9, 11, 13, 15]);
  arr = [...arr].sort((a, b) => a - b);
  const target = arr[Math.floor(arr.length / 2)] ?? 7;
  const steps: VisualizerStep[] = [makeArrayStep("s0", arr, `Sorted array. Search for target = ${target}.`, { pointers: { lo: 0, hi: arr.length - 1 }, metrics: { target, comparisons: 0 } })];
  let lo = 0, hi = arr.length - 1, comparisons = 0;
  while (lo <= hi) {
    const mid = Math.floor(lo + (hi - lo) / 2);
    comparisons++;
    steps.push(makeArrayStep(`mid-${lo}-${hi}`, arr, `Check middle index ${mid} (value ${arr[mid]}).`, { pointers: { lo, mid, hi }, comparedIndices: [mid], metrics: { target, comparisons } }));
    if (arr[mid] === target) { steps.push(makeArrayStep("found", arr, `Found target ${target} at index ${mid}.`, { activeIndices: [mid], pointers: { lo, mid, hi }, metrics: { target, comparisons } })); return steps; }
    if (arr[mid] < target) { steps.push(makeArrayStep(`right-${lo}-${hi}`, arr, `${arr[mid]} < ${target}, discard left half. Move lo to ${mid + 1}.`, { pointers: { lo: mid + 1, hi }, metrics: { target, comparisons } })); lo = mid + 1; }
    else { steps.push(makeArrayStep(`left-${lo}-${hi}`, arr, `${arr[mid]} > ${target}, discard right half. Move hi to ${mid - 1}.`, { pointers: { lo, hi: mid - 1 }, metrics: { target, comparisons } })); hi = mid - 1; }
  }
  steps.push(makeArrayStep("notfound", arr, `Target ${target} not found.`, { metrics: { target, comparisons } }));
  return steps;
}

function linearSearchSteps(input?: unknown): VisualizerStep[] {
  const arr = clampArr(input, [4, 2, 7, 1, 9, 3]);
  const target = 9;
  const steps: VisualizerStep[] = [makeArrayStep("s0", arr, `Scan the array left to right looking for ${target}.`, { metrics: { target, comparisons: 0 } })];
  let comparisons = 0;
  for (let i = 0; i < arr.length; i++) {
    comparisons++;
    steps.push(makeArrayStep(`c-${i}`, arr, `Check index ${i}: value ${arr[i]} ${arr[i] === target ? "==" : "!="} ${target}.`, { comparedIndices: [i], metrics: { target, comparisons } }));
    if (arr[i] === target) { steps.push(makeArrayStep("found", arr, `Found ${target} at index ${i}.`, { activeIndices: [i], metrics: { target, comparisons } })); return steps; }
  }
  steps.push(makeArrayStep("notfound", arr, `Target ${target} not found after checking every element.`, { metrics: { target, comparisons } }));
  return steps;
}

function twoPointersSteps(): VisualizerStep[] {
  const arr = [1, 2, 3, 4, 6, 8, 9];
  const target = 10;
  const steps: VisualizerStep[] = [makeArrayStep("s0", arr, `Sorted array, target = ${target}. Use left/right pointers.`, { pointers: { left: 0, right: arr.length - 1 }, metrics: { target } })];
  let l = 0, r = arr.length - 1;
  while (l < r) {
    const sum = arr[l] + arr[r];
    steps.push(makeArrayStep(`chk-${l}-${r}`, arr, `left=${l} (${arr[l]}), right=${r} (${arr[r]}), sum=${sum}.`, { pointers: { left: l, right: r }, comparedIndices: [l, r], metrics: { target, sum } }));
    if (sum === target) { steps.push(makeArrayStep("found", arr, `Found pair: ${arr[l]} + ${arr[r]} = ${target}.`, { activeIndices: [l, r], pointers: { left: l, right: r }, metrics: { target, sum } })); return steps; }
    if (sum < target) { l++; steps.push(makeArrayStep(`l-${l}-${r}`, arr, `Sum too small. Move left pointer right to ${l}.`, { pointers: { left: l, right: r }, metrics: { target } })); }
    else { r--; steps.push(makeArrayStep(`r-${l}-${r}`, arr, `Sum too large. Move right pointer left to ${r}.`, { pointers: { left: l, right: r }, metrics: { target } })); }
  }
  steps.push(makeArrayStep("none", arr, "No pair found.", { metrics: { target } }));
  return steps;
}

function slidingWindowSteps(): VisualizerStep[] {
  const arr = [2, 1, 5, 1, 3, 2];
  const k = 3;
  let windowSum = 0;
  const steps: VisualizerStep[] = [makeArrayStep("s0", arr, `Find max sum of any contiguous window of size k=${k}.`, { metrics: { k, windowSum: 0, best: 0 } })];
  for (let i = 0; i < k; i++) windowSum += arr[i];
  let best = windowSum;
  steps.push(makeArrayStep("init", arr, `Build first window [0..${k - 1}]. windowSum=${windowSum}.`, { activeIndices: [0, 1, 2], pointers: { left: 0, right: k - 1 }, metrics: { k, windowSum, best } }));
  for (let right = k; right < arr.length; right++) {
    const left = right - k;
    windowSum += arr[right] - arr[left];
    best = Math.max(best, windowSum);
    const indices = Array.from({ length: k }, (_, i) => left + 1 + i);
    steps.push(makeArrayStep(`w-${right}`, arr, `Slide window: remove ${arr[left]}, add ${arr[right]}. windowSum=${windowSum}, best=${best}.`, { activeIndices: indices, pointers: { left: left + 1, right }, metrics: { k, windowSum, best } }));
  }
  steps.push(makeArrayStep("done", arr, `Maximum sum window of size ${k} is ${best}.`, { metrics: { k, best } }));
  return steps;
}

function stackSteps(): VisualizerStep[] {
  const ops: Array<{ op: string; value?: number }> = [{ op: "push", value: 10 }, { op: "push", value: 20 }, { op: "push", value: 30 }, { op: "peek" }, { op: "pop" }, { op: "push", value: 40 }, { op: "pop" }];
  const st: number[] = [];
  const steps: VisualizerStep[] = [{ id: "s0", description: "Start with an empty stack (LIFO).", structureValues: [], structureLabel: "Stack (top at right)", metrics: { size: 0 } }];
  ops.forEach((o, i) => {
    if (o.op === "push") { st.push(o.value!); steps.push({ id: `p-${i}`, description: `push(${o.value}) — add to top.`, structureValues: [...st], structureLabel: "Stack (top at right)", activeIndices: [st.length - 1], metrics: { size: st.length, top: st[st.length - 1] } }); }
    else if (o.op === "pop") { const v = st.pop(); steps.push({ id: `pop-${i}`, description: `pop() — remove top value ${v}.`, structureValues: [...st], structureLabel: "Stack (top at right)", metrics: { size: st.length, popped: String(v) } }); }
    else { steps.push({ id: `peek-${i}`, description: `peek() — top is ${st[st.length - 1]} (not removed).`, structureValues: [...st], structureLabel: "Stack (top at right)", activeIndices: [st.length - 1], metrics: { size: st.length, top: st[st.length - 1] } }); }
  });
  return steps;
}

function queueSteps(): VisualizerStep[] {
  const ops: Array<{ op: string; value?: number }> = [{ op: "enqueue", value: 10 }, { op: "enqueue", value: 20 }, { op: "enqueue", value: 30 }, { op: "front" }, { op: "dequeue" }, { op: "enqueue", value: 40 }];
  const q: number[] = [];
  const steps: VisualizerStep[] = [{ id: "s0", description: "Start with an empty queue (FIFO).", structureValues: [], structureLabel: "Queue (front at left)", metrics: { size: 0 } }];
  ops.forEach((o, i) => {
    if (o.op === "enqueue") { q.push(o.value!); steps.push({ id: `e-${i}`, description: `enqueue(${o.value}) — add to back.`, structureValues: [...q], structureLabel: "Queue (front at left)", activeIndices: [q.length - 1], metrics: { size: q.length, front: q[0], back: q[q.length - 1] } }); }
    else if (o.op === "dequeue") { const v = q.shift(); steps.push({ id: `d-${i}`, description: `dequeue() — remove front value ${v}.`, structureValues: [...q], structureLabel: "Queue (front at left)", metrics: { size: q.length, dequeued: String(v) } }); }
    else { steps.push({ id: `f-${i}`, description: `front() — front is ${q[0]} (not removed).`, structureValues: [...q], structureLabel: "Queue (front at left)", activeIndices: [0], metrics: { size: q.length, front: q[0] } }); }
  });
  return steps;
}

function bfsSteps(): VisualizerStep[] {
  const nodes = [
    { id: "A", label: "A", x: 200, y: 40 }, { id: "B", label: "B", x: 100, y: 130 }, { id: "C", label: "C", x: 300, y: 130 },
    { id: "D", label: "D", x: 50, y: 230 }, { id: "E", label: "E", x: 150, y: 230 }, { id: "F", label: "F", x: 300, y: 230 },
  ];
  const edges = [{ from: "A", to: "B" }, { from: "A", to: "C" }, { from: "B", to: "D" }, { from: "B", to: "E" }, { from: "C", to: "F" }];
  const adj: Record<string, string[]> = { A: ["B", "C"], B: ["A", "D", "E"], C: ["A", "F"], D: ["B"], E: ["B"], F: ["C"] };
  const visited = new Set<string>(); const q: string[] = ["A"]; visited.add("A");
  const steps: VisualizerStep[] = [{ id: "s0", description: "Start BFS at A. Push A into queue and mark visited.", nodes, edges, visitedNodeIds: ["A"], activeNodeIds: ["A"], structureValues: ["A"], structureLabel: "Queue", metrics: { visited: 1 } }];
  while (q.length) {
    const u = q.shift()!;
    steps.push({ id: `pop-${u}-${q.length}`, description: `Dequeue ${u}. Explore its neighbors.`, nodes, edges, visitedNodeIds: [...visited], activeNodeIds: [u], structureValues: [...q], structureLabel: "Queue", metrics: { visited: visited.size } });
    for (const v of adj[u]) {
      if (!visited.has(v)) { visited.add(v); q.push(v); steps.push({ id: `vis-${u}-${v}`, description: `Visit ${v} from ${u}. Mark visited and enqueue ${v}.`, nodes, edges, visitedNodeIds: [...visited], activeNodeIds: [v], structureValues: [...q], structureLabel: "Queue", metrics: { visited: visited.size } }); }
    }
  }
  steps.push({ id: "done", description: "BFS complete. Order reached level by level: A, B, C, D, E, F.", nodes, edges, visitedNodeIds: [...visited], structureValues: [], structureLabel: "Queue", metrics: { visited: visited.size } });
  return steps;
}

function dfsSteps(): VisualizerStep[] {
  const nodes = [
    { id: "A", label: "A", x: 200, y: 40 }, { id: "B", label: "B", x: 100, y: 130 }, { id: "C", label: "C", x: 300, y: 130 },
    { id: "D", label: "D", x: 50, y: 230 }, { id: "E", label: "E", x: 150, y: 230 }, { id: "F", label: "F", x: 300, y: 230 },
  ];
  const edges = [{ from: "A", to: "B" }, { from: "A", to: "C" }, { from: "B", to: "D" }, { from: "B", to: "E" }, { from: "C", to: "F" }];
  const adj: Record<string, string[]> = { A: ["B", "C"], B: ["A", "D", "E"], C: ["A", "F"], D: ["B"], E: ["B"], F: ["C"] };
  const visited = new Set<string>(); const steps: VisualizerStep[] = [];
  function go(u: string) {
    visited.add(u);
    steps.push({ id: `visit-${u}-${steps.length}`, description: `Visit ${u}. Go deeper before exploring siblings.`, nodes, edges, visitedNodeIds: [...visited], activeNodeIds: [u], structureValues: [...visited], structureLabel: "Visited order", metrics: { visited: visited.size } });
    for (const v of adj[u]) { if (!visited.has(v)) go(v); }
    steps.push({ id: `back-${u}-${steps.length}`, description: `Backtrack from ${u}.`, nodes, edges, visitedNodeIds: [...visited], activeNodeIds: [u], structureValues: [...visited], structureLabel: "Visited order", metrics: { visited: visited.size } });
  }
  go("A");
  steps.unshift({ id: "s0", description: "Start DFS at A. DFS explores depth-first, then backtracks.", nodes, edges, visitedNodeIds: [], structureValues: [], structureLabel: "Visited order", metrics: { visited: 0 } });
  steps.push({ id: "done", description: "DFS complete. Visit order was A, B, D, E, C, F.", nodes, edges, visitedNodeIds: [...visited], structureValues: [...visited], structureLabel: "Visited order", metrics: { visited: visited.size } });
  return steps;
}


function mergeSortSteps(input?: unknown): VisualizerStep[] {
  const arr = clampArr(input, [38, 27, 43, 3, 9, 82, 10]);
  const a = [...arr];
  const steps: VisualizerStep[] = [makeArrayStep("s0", a, "Merge sort: divide array into halves, sort each half, then merge.", { metrics: { size: a.length } })];
  function merge(l:number,m:number,r:number){
    const left=a.slice(l,m+1), right=a.slice(m+1,r+1);
    let i=0,j=0,k=l;
    steps.push(makeArrayStep(`merge-${l}-${r}`, a, `Merge ranges [${l}..${m}] and [${m+1}..${r}].`, { comparedIndices: Array.from({length:r-l+1},(_,x)=>l+x), metrics:{left:left.join(','), right:right.join(',')} }));
    while(i<left.length && j<right.length){
      if(left[i] <= right[j]) { a[k]=left[i++]; }
      else { a[k]=right[j++]; }
      steps.push(makeArrayStep(`m-${l}-${r}-${k}`, a, `Placed ${a[k]} at index ${k}.`, { activeIndices:[k], comparedIndices:Array.from({length:r-l+1},(_,x)=>l+x) }));
      k++;
    }
    while(i<left.length){ a[k]=left[i++]; steps.push(makeArrayStep(`ml-${l}-${k}`, a, `Copy remaining left value ${a[k]} to index ${k}.`, { activeIndices:[k] })); k++; }
    while(j<right.length){ a[k]=right[j++]; steps.push(makeArrayStep(`mr-${l}-${k}`, a, `Copy remaining right value ${a[k]} to index ${k}.`, { activeIndices:[k] })); k++; }
    steps.push(makeArrayStep(`done-${l}-${r}`, a, `Range [${l}..${r}] is now merged and sorted.`, { sortedIndices:Array.from({length:r-l+1},(_,x)=>l+x) }));
  }
  function sort(l:number,r:number){ if(l>=r) return; const m=Math.floor((l+r)/2); steps.push(makeArrayStep(`split-${l}-${r}`, a, `Split [${l}..${r}] into [${l}..${m}] and [${m+1}..${r}].`, { comparedIndices:Array.from({length:r-l+1},(_,x)=>l+x) })); sort(l,m); sort(m+1,r); merge(l,m,r); }
  sort(0,a.length-1);
  steps.push(makeArrayStep("done", a, "Merge sort complete.", { sortedIndices:a.map((_,i)=>i) }));
  return steps;
}

function quickSortSteps(input?: unknown): VisualizerStep[] {
  const arr = clampArr(input, [10, 7, 8, 9, 1, 5]);
  const a=[...arr];
  const steps: VisualizerStep[]=[makeArrayStep("s0",a,"Quick sort: partition around a pivot, then recursively sort partitions.",{metrics:{size:a.length}})];
  function partition(lo:number,hi:number){
    const pivot=a[hi]; let i=lo;
    steps.push(makeArrayStep(`p-${lo}-${hi}`, a, `Partition [${lo}..${hi}] with pivot ${pivot} (index ${hi}).`, { activeIndices:[hi], pointers:{lo,hi}, metrics:{pivot} }));
    for(let j=lo;j<hi;j++){
      steps.push(makeArrayStep(`cmp-${lo}-${hi}-${j}`, a, `Compare a[${j}]=${a[j]} with pivot ${pivot}.`, { comparedIndices:[j,hi], pointers:{i,j} }));
      if(a[j] <= pivot){ [a[i],a[j]]=[a[j],a[i]]; steps.push(makeArrayStep(`sw-${lo}-${hi}-${j}`, a, `a[${j}] <= pivot, swap indices ${i} and ${j}.`, { activeIndices:[i,j], pointers:{i:i+1,j} })); i++; }
    }
    [a[i],a[hi]]=[a[hi],a[i]];
    steps.push(makeArrayStep(`pivot-${i}`, a, `Place pivot ${pivot} at index ${i}. Elements left are <= pivot, right are > pivot.`, { activeIndices:[i], sortedIndices:[i] }));
    return i;
  }
  function sort(lo:number,hi:number){ if(lo>=hi){ if(lo===hi) steps.push(makeArrayStep(`single-${lo}`, a, `Single element at ${lo} is already sorted.`, { sortedIndices:[lo]})); return; } const p=partition(lo,hi); sort(lo,p-1); sort(p+1,hi); }
  sort(0,a.length-1);
  steps.push(makeArrayStep("done",a,"Quick sort complete.",{sortedIndices:a.map((_,i)=>i)}));
  return steps;
}

function subsetsSteps(): VisualizerStep[] {
  const nums=[1,2,3];
  const steps: VisualizerStep[] = [{id:"s0", description:"Generate subsets of [1,2,3] using include/exclude decisions.", structureValues:[], structureLabel:"Current subset", metrics:{count:0}}];
  const cur:number[]=[]; let count=0;
  function dfs(i:number){
    if(i===nums.length){ count++; steps.push({id:`leaf-${count}`, description:`Record subset [${cur.join(', ')}].`, structureValues:[...cur], structureLabel:"Current subset", metrics:{count, index:i}}); return; }
    steps.push({id:`ex-${i}-${count}`, description:`Exclude ${nums[i]} and recurse.`, structureValues:[...cur], structureLabel:"Current subset", metrics:{index:i, decision:'exclude '+nums[i]}});
    dfs(i+1);
    cur.push(nums[i]);
    steps.push({id:`in-${i}-${count}`, description:`Include ${nums[i]} and recurse.`, structureValues:[...cur], structureLabel:"Current subset", metrics:{index:i, decision:'include '+nums[i]}});
    dfs(i+1);
    cur.pop();
  }
  dfs(0);
  steps.push({id:"done", description:"All 8 subsets generated (2^3).", structureValues:[], structureLabel:"Done", metrics:{total:count}});
  return steps;
}

function fibSteps(): VisualizerStep[] {
  // show tabulation
  const n = 7;
  const dp = Array(n + 1).fill(0);
  const steps: VisualizerStep[] = [{ id: "s0", description: `Compute Fibonacci(${n}) bottom-up. dp[0]=0, dp[1]=1.`, array: [0, 1, ...Array(n - 1).fill(null as unknown as number)].map(v => (v === null ? 0 : v)), metrics: { n, i: 1 } }];
  dp[0] = 0; dp[1] = 1;
  for (let i = 2; i <= n; i++) {
    dp[i] = dp[i - 1] + dp[i - 2];
    steps.push({ id: `i-${i}`, description: `dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i - 1]} + ${dp[i - 2]} = ${dp[i]}.`, array: dp.slice(0, n + 1), activeIndices: [i], comparedIndices: [i - 1, i - 2], metrics: { n, i, [`dp[${i}]`]: dp[i] } });
  }
  steps.push({ id: "done", description: `Fibonacci(${n}) = ${dp[n]}.`, array: dp.slice(0, n + 1), activeIndices: [n], metrics: { n, answer: dp[n] } });
  return steps;
}

export const visualizers: VisualizerDefinition[] = [
  { id: "v-bubble", slug: "bubble-sort", title: "Bubble Sort", category: "Sorting", summary: "Adjacent swaps bubble the largest values to the end.", complexity: { time: "O(n^2)", space: "O(1)" }, generateSteps: bubbleSteps },
  { id: "v-selection", slug: "selection-sort", title: "Selection Sort", category: "Sorting", summary: "Select the minimum remaining element and place it next.", complexity: { time: "O(n^2)", space: "O(1)" }, generateSteps: selectionSteps },
  { id: "v-insertion", slug: "insertion-sort", title: "Insertion Sort", category: "Sorting", summary: "Insert each element into its correct position in the sorted prefix.", complexity: { time: "O(n^2)", space: "O(1)" }, generateSteps: insertionSteps },
  { id: "v-merge", slug: "merge-sort", title: "Merge Sort", category: "Sorting", summary: "Divide and conquer: sort halves then merge.", complexity: { time: "O(n log n)", space: "O(n)" }, generateSteps: mergeSortSteps },
  { id: "v-quick", slug: "quick-sort", title: "Quick Sort", category: "Sorting", summary: "Partition around a pivot and recurse.", complexity: { time: "O(n log n) avg", space: "O(log n)" }, generateSteps: quickSortSteps },
  { id: "v-heap-sort", slug: "heap-sort", title: "Heap Sort", category: "Sorting", summary: "Build a max-heap and extract max repeatedly.", complexity: { time: "O(n log n)", space: "O(1)" }, generateSteps: heapSortSteps },
  { id: "v-linear", slug: "linear-search", title: "Linear Search", category: "Searching", summary: "Check each element one by one.", complexity: { time: "O(n)", space: "O(1)" }, generateSteps: linearSearchSteps },
  { id: "v-binary", slug: "binary-search", title: "Binary Search", category: "Searching", summary: "Halve the sorted search space each step.", complexity: { time: "O(log n)", space: "O(1)" }, generateSteps: binarySearchSteps },
  { id: "v-two-pointers", slug: "two-pointers", title: "Two Pointers", category: "Arrays", summary: "Move two indices toward each other to find a pair.", complexity: { time: "O(n)", space: "O(1)" }, generateSteps: twoPointersSteps },
  { id: "v-sliding-window", slug: "sliding-window", title: "Sliding Window", category: "Arrays", summary: "Maintain a moving window over contiguous elements.", complexity: { time: "O(n)", space: "O(1)" }, generateSteps: slidingWindowSteps },
  { id: "v-prefix-sums", slug: "prefix-sums", title: "Prefix Sums", category: "Arrays", summary: "Precompute cumulative sums for O(1) range queries.", complexity: { time: "O(n) build", space: "O(n)" }, generateSteps: prefixSumSteps },
  { id: "v-stack", slug: "stack", title: "Stack", category: "Data Structures", summary: "LIFO operations: push, pop, peek.", complexity: { time: "O(1) per op", space: "O(n)" }, generateSteps: stackSteps },
  { id: "v-queue", slug: "queue", title: "Queue", category: "Data Structures", summary: "FIFO operations: enqueue, dequeue, front.", complexity: { time: "O(1) per op", space: "O(n)" }, generateSteps: queueSteps },
  { id: "v-linked-list", slug: "linked-list", title: "Linked List", category: "Data Structures", summary: "Nodes linked by pointers; insert/delete by relinking.", complexity: { time: "O(n) search", space: "O(n)" }, generateSteps: linkedListSteps },
  { id: "v-hash-table", slug: "hash-table", title: "Hash Table", category: "Data Structures", summary: "Hash keys to buckets for average O(1) lookup.", complexity: { time: "O(1) avg", space: "O(n)" }, generateSteps: hashTableSteps },
  { id: "v-heap", slug: "heap", title: "Heap", category: "Data Structures", summary: "A priority structure keeping min/max at the root.", complexity: { time: "O(log n) push/pop", space: "O(n)" }, generateSteps: heapSteps },
  { id: "v-trie", slug: "trie", title: "Trie", category: "Data Structures", summary: "Prefix tree for fast word/prefix operations.", complexity: { time: "O(L)", space: "O(total chars)" }, generateSteps: trieSteps },
  { id: "v-bfs", slug: "graph-bfs", title: "BFS (Graph)", category: "Graphs", summary: "Breadth-first traversal using a queue.", complexity: { time: "O(V+E)", space: "O(V)" }, generateSteps: bfsSteps },
  { id: "v-dfs", slug: "graph-dfs", title: "DFS (Graph)", category: "Graphs", summary: "Depth-first traversal using recursion/stack.", complexity: { time: "O(V+E)", space: "O(V)" }, generateSteps: dfsSteps },
  { id: "v-dijkstra", slug: "dijkstra", title: "Dijkstra's Algorithm", category: "Graphs", summary: "Shortest paths from source in non-negative weighted graphs.", complexity: { time: "O((V+E) log V)", space: "O(V)" }, generateSteps: dijkstraSteps },
  { id: "v-topo", slug: "topological-sort", title: "Topological Sort", category: "Graphs", summary: "Order DAG nodes so dependencies come first.", complexity: { time: "O(V+E)", space: "O(V)" }, generateSteps: topoSteps },
  { id: "v-mst", slug: "mst", title: "Minimum Spanning Tree", category: "Graphs", summary: "Connect all nodes with minimum total edge weight.", complexity: { time: "O(E log E)", space: "O(V)" }, generateSteps: mstSteps },
  { id: "v-fib", slug: "fibonacci-dp", title: "Fibonacci (DP)", category: "Dynamic Programming", summary: "Bottom-up DP builds answers from base cases.", complexity: { time: "O(n)", space: "O(n)" }, generateSteps: fibSteps },
  { id: "v-climb", slug: "climbing-stairs-dp", title: "Climbing Stairs (DP)", category: "Dynamic Programming", summary: "Count ways by combining previous two states.", complexity: { time: "O(n)", space: "O(1)" }, generateSteps: fibSteps },
  { id: "v-lcs", slug: "lcs-dp", title: "LCS (DP Table)", category: "Dynamic Programming", summary: "Fill a 2D table to find longest common subsequence.", complexity: { time: "O(n*m)", space: "O(n*m)" }, generateSteps: lcsSteps },
  { id: "v-grid", slug: "grid-paths-dp", title: "Grid Paths (DP)", category: "Dynamic Programming", summary: "Count or optimize paths through a grid.", complexity: { time: "O(m*n)", space: "O(m*n)" }, generateSteps: gridPathsSteps },
  { id: "v-knapsack", slug: "knapsack-dp", title: "0/1 Knapsack (DP)", category: "Dynamic Programming", summary: "Choose items for max value within capacity.", complexity: { time: "O(n*W)", space: "O(W)" }, generateSteps: knapsackSteps },
  { id: "v-subsets", slug: "subsets", title: "Subsets", category: "Recursion & Backtracking", summary: "Include/exclude decisions generate the power set.", complexity: { time: "O(n*2^n)", space: "O(n)" }, generateSteps: subsetsSteps },
  { id: "v-permutations", slug: "permutations", title: "Permutations", category: "Recursion & Backtracking", summary: "Choose unused elements at each position.", complexity: { time: "O(n*n!)", space: "O(n)" }, generateSteps: permutationsSteps },
  { id: "v-nqueens", slug: "n-queens", title: "N-Queens", category: "Recursion & Backtracking", summary: "Place queens row by row with safety checks.", complexity: { time: "O(N!)", space: "O(N^2)" }, generateSteps: nQueensSteps },
  { id: "v-recursion", slug: "recursion-tree", title: "Recursion Tree", category: "Recursion & Backtracking", summary: "Visualize recursive calls and how they unwind.", complexity: { time: "depends", space: "depends" }, generateSteps: fibSteps },
  { id: "v-tree-traversals", slug: "tree-traversals", title: "Tree Traversals", category: "Trees", summary: "Inorder, preorder, postorder, and level-order traversals.", complexity: { time: "O(n)", space: "O(h)" }, generateSteps: treeTraversalSteps },
  { id: "v-bst", slug: "bst", title: "BST Insert/Search", category: "Trees", summary: "Use BST ordering to insert and find values.", complexity: { time: "O(log n) avg", space: "O(h)" }, generateSteps: bstSteps },
  { id: "v-binary-tree", slug: "binary-tree", title: "Binary Tree", category: "Trees", summary: "A hierarchical structure with left/right children.", complexity: { time: "O(n) traversal", space: "O(h)" }, generateSteps: binaryTreeSteps },
  { id: "v-array-basics", slug: "array-basics", title: "Array Basics", category: "Arrays", summary: "Access, traverse, insert, and delete in arrays.", complexity: { time: "varies", space: "O(n)" }, generateSteps: linearSearchSteps },
  { id: "v-kadane", slug: "kadane", title: "Kadane's Algorithm", category: "Arrays", summary: "Track current and best subarray sums.", complexity: { time: "O(n)", space: "O(1)" }, generateSteps: kadaneSteps },
];

export const visualizersBySlug = Object.fromEntries(visualizers.map(v => [v.slug, v]));
