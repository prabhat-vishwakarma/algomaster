import type { VisualizerStep } from "../types";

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

function withNodeStates(nodes: VisualizerStep["nodes"], active: string[] = [], visited: string[] = []): VisualizerStep["nodes"] {
  return nodes?.map((n) => ({
    ...n,
    state: active.includes(n.id) ? ("active" as const) : visited.includes(n.id) ? ("visited" as const) : ("default" as const),
  }));
}

function withEdgeStates(edges: VisualizerStep["edges"], activePairs: string[] = [], pathPairs: string[] = []): VisualizerStep["edges"] {
  return edges?.map((e) => {
    const forward = `${e.from}-${e.to}`;
    const backward = `${e.to}-${e.from}`;
    const onPath = pathPairs.includes(forward) || pathPairs.includes(backward);
    const onActive = activePairs.includes(forward) || activePairs.includes(backward);
    return { ...e, state: onPath ? ("path" as const) : onActive ? ("active" as const) : ("default" as const) };
  });
}

export function heapSortSteps(input?: unknown): VisualizerStep[] {
  const a = clampArr(input, [4, 10, 3, 5, 1]);
  const steps: VisualizerStep[] = [
    makeArrayStep("s0", a, "Heap sort: build a max-heap, then repeatedly move the maximum to the end.", {
      metrics: { heapSize: a.length, comparisons: 0, swaps: 0 },
    }),
  ];
  let comparisons = 0;
  let swaps = 0;
  const sorted = (size: number) => Array.from({ length: a.length - size }, (_, k) => size + k);

  const siftDown = (root: number, size: number) => {
    while (true) {
      let largest = root;
      const left = 2 * root + 1;
      const right = 2 * root + 2;
      if (left < size) {
        comparisons++;
        steps.push(
          makeArrayStep(`cmp-l-${left}`, a, `Compare left child ${a[left]} with parent ${a[largest]}.`, {
            comparedIndices: [left, largest],
            sortedIndices: sorted(size),
            metrics: { heapSize: size, comparisons, swaps },
          }),
        );
        if (a[left] > a[largest]) largest = left;
      }
      if (right < size) {
        comparisons++;
        steps.push(
          makeArrayStep(`cmp-r-${right}`, a, `Compare right child ${a[right]} with current largest ${a[largest]}.`, {
            comparedIndices: [right, largest],
            sortedIndices: sorted(size),
            metrics: { heapSize: size, comparisons, swaps },
          }),
        );
        if (a[right] > a[largest]) largest = right;
      }
      if (largest === root) {
        steps.push(
          makeArrayStep(`settled-${root}`, a, `Heap property holds at index ${root}.`, {
            activeIndices: [root],
            sortedIndices: sorted(size),
            metrics: { heapSize: size, comparisons, swaps },
          }),
        );
        return;
      }
      [a[root], a[largest]] = [a[largest], a[root]];
      swaps++;
      steps.push(
        makeArrayStep(`swap-${root}-${largest}`, a, `Swap ${a[root]} with its parent to restore the max-heap property.`, {
          activeIndices: [root, largest],
          sortedIndices: sorted(size),
          metrics: { heapSize: size, comparisons, swaps },
        }),
      );
      root = largest;
    }
  };

  for (let i = Math.floor(a.length / 2) - 1; i >= 0; i--) {
    steps.push(
      makeArrayStep(`build-${i}`, a, `Sift down the subtree rooted at index ${i} while building the max-heap.`, {
        activeIndices: [i],
        metrics: { heapSize: a.length, comparisons, swaps },
      }),
    );
    siftDown(i, a.length);
  }
  steps.push(
    makeArrayStep("heap-built", a, `Max-heap built. Root ${a[0]} is the largest value.`, {
      activeIndices: [0],
      metrics: { heapSize: a.length, comparisons, swaps },
    }),
  );

  for (let end = a.length - 1; end > 0; end--) {
    [a[0], a[end]] = [a[end], a[0]];
    swaps++;
    steps.push(
      makeArrayStep(`extract-${end}`, a, `Move the maximum ${a[end]} to sorted position ${end}.`, {
        activeIndices: [0, end],
        sortedIndices: sorted(end),
        metrics: { heapSize: end, comparisons, swaps },
      }),
    );
    siftDown(0, end);
  }
  steps.push(
    makeArrayStep("done", a, "Heap sort complete.", {
      sortedIndices: a.map((_, i) => i),
      metrics: { comparisons, swaps },
    }),
  );
  return steps;
}

export function prefixSumSteps(input?: unknown): VisualizerStep[] {
  const arr = clampArr(input, [3, 1, 4, 1, 5, 9, 2, 6]);
  const prefix = [0];
  const steps: VisualizerStep[] = [
    makeArrayStep("s0", arr, "Prefix sums allow any range sum to be answered in O(1) after O(n) preprocessing.", {
      metrics: { queries: 0 },
    }),
  ];
  for (let i = 0; i < arr.length; i++) {
    prefix.push(prefix[i] + arr[i]);
    steps.push(
      makeArrayStep("prefix-" + i, prefix.slice(1), `prefix[${i}] = ${i === 0 ? arr[0] : `${prefix[i]} + ${arr[i]}`} = ${prefix[i + 1]}.`, {
        activeIndices: [i],
        secondaryArray: [...arr],
        metrics: { index: i, sum: prefix[i + 1] },
      }),
    );
  }
  const queries: [number, number][] = [
    [0, 3],
    [2, 5],
    [1, 7],
  ];
  queries.forEach(([l, r], qi) => {
    const sum = prefix[r + 1] - prefix[l];
    steps.push(
      makeArrayStep("query-" + qi, arr, `Range [${l}..${r}]: prefix[${r + 1}] - prefix[${l}] = ${prefix[r + 1]} - ${prefix[l]} = ${sum}.`, {
        activeIndices: Array.from({ length: r - l + 1 }, (_, k) => l + k),
        comparedIndices: [l, r],
        secondaryArray: prefix.slice(1),
        metrics: { query: qi + 1, sum },
      }),
    );
  });
  return steps;
}

export function linkedListSteps(): VisualizerStep[] {
  let values = [3, 7, 9, 12];
  const steps: VisualizerStep[] = [
    {
      id: "s0",
      description: "Singly linked list: each node stores a value plus a pointer to the next node.",
      structureValues: [...values],
      structureLabel: "List values",
      metrics: { size: values.length },
    },
  ];
  for (let i = 0; i < values.length; i++) {
    steps.push({
      id: "traverse-" + i,
      description: `Follow the next pointer to node ${i}, whose value is ${values[i]}.`,
      structureValues: [...values],
      structureLabel: "List values",
      activeIndices: [i],
      metrics: { index: i, value: values[i] },
    });
  }
  values = [5, ...values];
  steps.push({
    id: "insert-head",
    description: "Insert at head: allocate a new node, point it at the old head, then move the head pointer.",
    structureValues: [...values],
    structureLabel: "List values",
    activeIndices: [0],
    metrics: { operation: "insertHead", size: values.length },
  });
  values = values.filter((_, i) => i !== 2);
  steps.push({
    id: "delete",
    description: "Delete index 2: relink the previous node's next pointer to skip the target node.",
    structureValues: [...values],
    structureLabel: "List values",
    activeIndices: [1],
    metrics: { operation: "deleteAt2", size: values.length },
  });
  values = [...values].reverse();
  steps.push({
    id: "reverse",
    description: "Reverse the list by walking once with prev/curr/next and flipping each next pointer.",
    structureValues: [...values],
    structureLabel: "List values",
    metrics: { operation: "reverse", size: values.length },
  });
  return steps;
}

export function hashTableSteps(): VisualizerStep[] {
  const buckets: string[][] = Array.from({ length: 5 }, () => []);
  let size = 0;
  const render = () => buckets.map((b, i) => `${i}: [${b.join(", ")}]`);
  const steps: VisualizerStep[] = [
    {
      id: "s0",
      description: "Hash table with h(key) = key mod 5. Keys mapping to the same bucket form a collision chain.",
      structureValues: render(),
      structureLabel: "Buckets",
      metrics: { size: 0 },
    },
  ];
  const items: [string, number][] = [
    ["apple", 0],
    ["banana", 1],
    ["cherry", 2],
    ["date", 4],
    ["elderberry", 0],
    ["fig", 2],
  ];
  for (const [key, h] of items) {
    buckets[h].push(key);
    size++;
    steps.push({
      id: "put-" + key,
      description: `Insert "${key}": h(key) = ${h}, append to bucket ${h} (chain length ${buckets[h].length}).`,
      structureValues: render(),
      structureLabel: "Buckets",
      activeIndices: [h],
      metrics: { size, bucket: h, chainLength: buckets[h].length },
    });
  }
  steps.push({
    id: "get-fig",
    description: 'Lookup "fig": hash to bucket 2, then compare each key in that chain until a match is found.',
    structureValues: render(),
    structureLabel: "Buckets",
    activeIndices: [2],
    metrics: { comparisons: 2, found: "fig" },
  });
  steps.push({
    id: "get-mango",
    description: 'Lookup "mango": hash to bucket 2, scan the whole chain and report that the key is absent.',
    structureValues: render(),
    structureLabel: "Buckets",
    activeIndices: [2],
    metrics: { comparisons: 3, found: String(false) },
  });
  return steps;
}

export function heapSteps(): VisualizerStep[] {
  const a: number[] = [];
  const steps: VisualizerStep[] = [
    makeArrayStep("s0", a, "Min-heap array view: parent of i is (i-1)/2; children are 2i+1 and 2i+2.", { metrics: { size: 0 } }),
  ];
  for (const value of [5, 3, 8, 1, 9, 2]) {
    a.push(value);
    steps.push(makeArrayStep("push-" + value, a, `Push ${value} at the end of the heap array.`, { activeIndices: [a.length - 1], metrics: { size: a.length } }));
    let i = a.length - 1;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (a[parent] <= a[i]) break;
      steps.push(
        makeArrayStep("cmp-" + parent + "-" + i, a, `Compare parent ${a[parent]} with child ${a[i]}.`, {
          comparedIndices: [parent, i],
          metrics: { size: a.length },
        }),
      );
      [a[parent], a[i]] = [a[i], a[parent]];
      steps.push(
        makeArrayStep("up-" + i, a, `Child is smaller; bubble ${a[parent]} upward.`, {
          activeIndices: [parent, i],
          metrics: { size: a.length },
        }),
      );
      i = parent;
    }
  }
  steps.push(makeArrayStep("root", a, `Root ${a[0]} is the minimum element.`, { activeIndices: [0], metrics: { size: a.length } }));
  const popped = a[0];
  a[0] = a[a.length - 1];
  a.pop();
  steps.push(
    makeArrayStep("pop", a, `Remove the minimum ${popped}: move the last element to the root, then sift down.`, {
      activeIndices: [0],
      metrics: { size: a.length, popped },
    }),
  );
  let root = 0;
  while (true) {
    let smallest = root;
    const left = 2 * root + 1;
    const right = 2 * root + 2;
    if (left < a.length && a[left] < a[smallest]) smallest = left;
    if (right < a.length && a[right] < a[smallest]) smallest = right;
    if (smallest === root) break;
    [a[root], a[smallest]] = [a[smallest], a[root]];
    steps.push(
      makeArrayStep("down-" + root + "-" + smallest, a, `Swap with the smaller child to restore the min-heap.`, {
        activeIndices: [root, smallest],
        metrics: { size: a.length },
      }),
    );
    root = smallest;
  }
  steps.push(makeArrayStep("done", a, `Heap restored after popping ${popped}.`, { activeIndices: [0], metrics: { size: a.length, min: a[0] } }));
  return steps;
}

export function trieSteps(): VisualizerStep[] {
  const paths: string[] = [];
  const steps: VisualizerStep[] = [
    {
      id: "s0",
      description: "Trie (prefix tree): every node represents a prefix, and a terminal marker marks a complete word.",
      structureValues: [...paths],
      structureLabel: "Prefix paths",
      metrics: { words: 0 },
    },
  ];
  for (const word of ["car", "cat", "dog"]) {
    let prefix = "";
    for (const ch of word) {
      prefix += ch;
      if (!paths.includes(prefix)) paths.push(prefix);
      steps.push({
        id: "insert-" + prefix,
        description: `Insert character "${ch}": create or follow the prefix node "${prefix}".`,
        structureValues: [...paths],
        structureLabel: "Prefix paths",
        activeIndices: [paths.indexOf(prefix)],
        metrics: { prefix },
      });
    }
    paths.push("*" + word);
    steps.push({
      id: "terminal-" + word,
      description: `Mark "${prefix}" as a complete word. Note that "car" and "cat" share the "ca" prefix.`,
      structureValues: [...paths],
      structureLabel: "Prefix paths",
      activeIndices: [paths.indexOf("*" + word)],
      metrics: { word, words: paths.filter((p) => p.startsWith("*")).length },
    });
  }
  steps.push({
    id: "search-ca",
    description: 'Search prefix "ca": follow c then a. Two terminal words live under this prefix, so prefix lookup succeeds.',
    structureValues: [...paths],
    structureLabel: "Prefix paths",
    activeIndices: [0, 1],
    metrics: { prefix: "ca", matches: 2 },
  });
  return steps;
}

const graphNodes: NonNullable<VisualizerStep["nodes"]> = [
  { id: "A", label: "A", x: 55, y: 55 },
  { id: "B", label: "B", x: 155, y: 55 },
  { id: "C", label: "C", x: 270, y: 55 },
  { id: "D", label: "D", x: 55, y: 180 },
  { id: "E", label: "E", x: 165, y: 180 },
  { id: "F", label: "F", x: 275, y: 180 },
];

const weightedEdges: NonNullable<VisualizerStep["edges"]> = [
  { from: "A", to: "B", label: "4" },
  { from: "A", to: "D", label: "2" },
  { from: "B", to: "C", label: "3" },
  { from: "B", to: "E", label: "1" },
  { from: "D", to: "E", label: "5" },
  { from: "E", to: "C", label: "2" },
  { from: "E", to: "F", label: "4" },
  { from: "C", to: "F", label: "3" },
];

export function dijkstraSteps(): VisualizerStep[] {
  const dist: Record<string, number> = { A: 0, B: Infinity, C: Infinity, D: Infinity, E: Infinity, F: Infinity };
  const parent: Record<string, string | null> = { A: null, B: null, C: null, D: null, E: null, F: null };
  const visited: string[] = [];
  const values = () => Object.entries(dist).map(([k, v]) => `${k}:${Number.isFinite(v) ? v : "inf"}`);
  const steps: VisualizerStep[] = [
    {
      id: "s0",
      description: "Dijkstra's algorithm: settle the nearest unvisited node, then relax its outgoing edges. Requires non-negative weights.",
      nodes: graphNodes,
      edges: weightedEdges,
      structureValues: values(),
      structureLabel: "Distance from A",
      metrics: { settled: 0 },
    },
  ];
  for (let iter = 0; iter < graphNodes.length; iter++) {
    let u = "";
    let best = Infinity;
    for (const node of graphNodes) {
      if (!visited.includes(node.id) && dist[node.id] < best) {
        best = dist[node.id];
        u = node.id;
      }
    }
    if (!u) break;
    visited.push(u);
    steps.push({
      id: "settle-" + u,
      description: `Settle ${u}: its tentative distance ${dist[u]} is the smallest among unvisited nodes.`,
      nodes: withNodeStates(graphNodes, [u], visited),
      edges: withEdgeStates(weightedEdges),
      visitedNodeIds: [...visited],
      structureValues: values(),
      structureLabel: "Distance from A",
      metrics: { settled: visited.length, node: u },
    });
    for (const edge of weightedEdges) {
      const v = edge.from === u ? edge.to : edge.to === u ? edge.from : null;
      if (!v || visited.includes(v)) continue;
      const weight = Number(edge.label);
      const old = dist[v];
      const candidate = dist[u] + weight;
      const improved = candidate < old;
      if (improved) {
        dist[v] = candidate;
        parent[v] = u;
      }
      steps.push({
        id: "relax-" + u + "-" + v,
        description: `Relax ${u}->${v}: ${dist[u]} + ${weight} = ${candidate} ${improved ? `< ${old}, so update ${v} to ${candidate}` : `>= ${old}, so keep ${old}`}.`,
        nodes: withNodeStates(graphNodes, [u, v], visited),
        edges: withEdgeStates(weightedEdges, [`${u}-${v}`]),
        visitedNodeIds: [...visited],
        structureValues: values(),
        structureLabel: "Distance from A",
        metrics: { node: v, distance: dist[v], weight },
      });
    }
  }
  const pathEdges: string[] = [];
  const pathNodes: string[] = [];
  let cursor: string | null = "F";
  while (cursor) {
    const currentId: string = cursor;
    pathNodes.push(currentId);
    const p: string | null = parent[currentId];
    if (p) pathEdges.push(`${p}-${currentId}`);
    cursor = p;
  }
  steps.push({
    id: "done",
    description: `Shortest path to F has length ${dist.F}: ${pathNodes.reverse().join(" -> ")}.`,
    nodes: withNodeStates(graphNodes, [], pathNodes),
    edges: withEdgeStates(weightedEdges, [], pathEdges),
    structureValues: values(),
    structureLabel: "Distance from A",
    metrics: { distance: dist.F },
  });
  return steps;
}

export function topoSteps(): VisualizerStep[] {
  const edges: NonNullable<VisualizerStep["edges"]> = [
    { from: "A", to: "C", directed: true },
    { from: "B", to: "C", directed: true },
    { from: "C", to: "D", directed: true },
    { from: "C", to: "E", directed: true },
    { from: "D", to: "F", directed: true },
    { from: "E", to: "F", directed: true },
  ];
  const indegree: Record<string, number> = { A: 0, B: 0, C: 2, D: 1, E: 1, F: 2 };
  const order: string[] = [];
  const steps: VisualizerStep[] = [
    {
      id: "s0",
      description: "Topological sort: repeatedly emit a node with indegree zero and decrement its neighbors. Only defined for a DAG.",
      nodes: graphNodes,
      edges,
      structureValues: [...order],
      structureLabel: "Topological order",
      metrics: { emitted: 0 },
    },
  ];
  while (order.length < graphNodes.length) {
    const next = graphNodes.find((n) => indegree[n.id] === 0 && !order.includes(n.id));
    if (!next) {
      steps.push({
        id: "cycle",
        description: "No zero-indegree node remains: the remaining nodes form a cycle, so no topological order exists.",
        nodes: withNodeStates(graphNodes, graphNodes.filter((n) => !order.includes(n.id)).map((n) => n.id)),
        edges,
        structureValues: [...order],
        structureLabel: "Topological order",
        metrics: { emitted: order.length, cycle: String(true) },
      });
      break;
    }
    order.push(next.id);
    steps.push({
      id: "emit-" + next.id,
      description: `Emit ${next.id} (indegree zero) and decrement the indegree of its outgoing neighbors.`,
      nodes: withNodeStates(graphNodes, [next.id], order),
      edges: withEdgeStates(edges, edges.filter((e) => e.from === next.id).map((e) => `${e.from}-${e.to}`)),
      structureValues: [...order],
      structureLabel: "Topological order",
      metrics: { emitted: order.length, node: next.id },
    });
    for (const edge of edges) {
      if (edge.from === next.id) indegree[edge.to]--;
    }
  }
  steps.push({
    id: "done",
    description: `Topological order: ${order.join(" -> ")}. Every edge points forward in this order.`,
    nodes: withNodeStates(graphNodes, [], order),
    edges: withEdgeStates(edges, [], edges.map((e) => `${e.from}-${e.to}`)),
    structureValues: [...order],
    structureLabel: "Topological order",
    metrics: { nodes: order.length },
  });
  return steps;
}

export function mstSteps(): VisualizerStep[] {
  const parent: Record<string, string> = Object.fromEntries(graphNodes.map((n) => [n.id, n.id]));
  const find = (x: string): string => {
    while (parent[x] !== x) {
      parent[x] = parent[parent[x]];
      x = parent[x];
    }
    return x;
  };
  const sorted = [...weightedEdges].sort((a, b) => Number(a.label) - Number(b.label));
  const chosen: string[] = [];
  let total = 0;
  const steps: VisualizerStep[] = [
    {
      id: "s0",
      description: "Kruskal's MST algorithm: sort edges by weight and add an edge only when it connects two different components.",
      nodes: graphNodes,
      edges: weightedEdges,
      structureValues: [`cost: ${total}`, `edges: ${chosen.length}`],
      structureLabel: "Spanning tree",
      metrics: { cost: 0, edges: 0 },
    },
  ];
  for (const edge of sorted) {
    const aRoot = find(edge.from);
    const bRoot = find(edge.to);
    const weight = Number(edge.label);
    if (aRoot === bRoot) {
      steps.push({
        id: "reject-" + edge.from + "-" + edge.to,
        description: `Reject edge ${edge.from}-${edge.to} (weight ${weight}): it would form a cycle within one component.`,
        nodes: graphNodes,
        edges: withEdgeStates(weightedEdges, [`${edge.from}-${edge.to}`]),
        structureValues: [`cost: ${total}`, `edges: ${chosen.length}`],
        structureLabel: "Spanning tree",
        metrics: { cost: total, edges: chosen.length, weight, accepted: String(false) },
      });
      continue;
    }
    parent[aRoot] = bRoot;
    chosen.push(`${edge.from}-${edge.to}`);
    total += weight;
    steps.push({
      id: "accept-" + edge.from + "-" + edge.to,
      description: `Accept edge ${edge.from}-${edge.to} (weight ${weight}): it joins two different components.`,
      nodes: withNodeStates(graphNodes, [edge.from, edge.to]),
      edges: withEdgeStates(weightedEdges, [], chosen),
      structureValues: [`cost: ${total}`, `edges: ${chosen.length}`],
      structureLabel: "Spanning tree",
      metrics: { cost: total, edges: chosen.length, weight, accepted: String(true) },
    });
  }
  steps.push({
    id: "done",
    description: `Minimum spanning tree has ${chosen.length} edges and total weight ${total}.`,
    nodes: withNodeStates(graphNodes, [], graphNodes.map((n) => n.id)),
    edges: withEdgeStates(weightedEdges, [], chosen),
    structureValues: [`cost: ${total}`, `edges: ${chosen.length}`],
    structureLabel: "Spanning tree",
    metrics: { cost: total, edges: chosen.length },
  });
  return steps;
}

export function lcsSteps(): VisualizerStep[] {
  const s1 = "ABCD";
  const s2 = "ACBD";
  const dp = Array.from({ length: s1.length + 1 }, () => Array<number>(s2.length + 1).fill(0));
  const copy = () => dp.map((row) => [...row]);
  const steps: VisualizerStep[] = [
    {
      id: "s0",
      description: `LCS DP for "${s1}" and "${s2}". Cell [i][j] stores the LCS length of the first i and first j characters.`,
      grid: copy(),
      metrics: { i: 0, j: 0 },
    },
  ];
  for (let i = 1; i <= s1.length; i++) {
    for (let j = 1; j <= s2.length; j++) {
      if (s1[i - 1] === s2[j - 1]) {
        dp[i][j] = dp[i - 1][j - 1] + 1;
      } else {
        dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
      }
      steps.push({
        id: "cell-" + i + "-" + j,
        description:
          s1[i - 1] === s2[j - 1]
            ? `Match "${s1[i - 1]}": dp[${i}][${j}] = dp[${i - 1}][${j - 1}] + 1 = ${dp[i][j]}.`
            : `No match: dp[${i}][${j}] = max(${dp[i - 1][j]}, ${dp[i][j - 1]}) = ${dp[i][j]}.`,
        grid: copy(),
        activeCell: [i, j],
        metrics: { i, j, value: dp[i][j] },
      });
    }
  }
  const path: [number, number][] = [];
  let i = s1.length;
  let j = s2.length;
  while (i > 0 && j > 0) {
    if (s1[i - 1] === s2[j - 1]) {
      path.push([i, j]);
      i--;
      j--;
    } else if (dp[i - 1][j] >= dp[i][j - 1]) {
      i--;
    } else {
      j--;
    }
  }
  steps.push({
    id: "backtrack",
    description: `Backtrack from [${s1.length}][${s2.length}]. Highlighted cells form one LCS of length ${dp[s1.length][s2.length]}.`,
    grid: copy(),
    highlightedCells: path,
    metrics: { length: dp[s1.length][s2.length] },
  });
  return steps;
}

export function gridPathsSteps(): VisualizerStep[] {
  const rows = 3;
  const cols = 4;
  const blocked = new Set(["1-1"]);
  const dp = Array.from({ length: rows }, () => Array<number>(cols).fill(0));
  const grid = (): (number | string)[][] =>
    Array.from({ length: rows }, (_, r) => Array.from({ length: cols }, (_, c) => (blocked.has(`${r}-${c}`) ? "X" : dp[r][c])));
  const steps: VisualizerStep[] = [
    {
      id: "s0",
      description: "Grid paths DP: each cell stores the number of ways to reach it from the top-left, moving only right or down.",
      grid: grid(),
      metrics: { rows, cols, blocked: blocked.size },
    },
  ];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (blocked.has(`${r}-${c}`)) {
        steps.push({
          id: "blocked-" + r + "-" + c,
          description: `Cell [${r}][${c}] is blocked, so it has 0 paths.`,
          grid: grid(),
          activeCell: [r, c],
          metrics: { r, c, paths: 0 },
        });
        continue;
      }
      dp[r][c] = r === 0 && c === 0 ? 1 : (r > 0 ? dp[r - 1][c] : 0) + (c > 0 ? dp[r][c - 1] : 0);
      steps.push({
        id: "cell-" + r + "-" + c,
        description: `Cell [${r}][${c}] = ${dp[r][c]} = paths from above (${r > 0 ? dp[r - 1][c] : 0}) + paths from left (${c > 0 ? dp[r][c - 1] : 0}).`,
        grid: grid(),
        activeCell: [r, c],
        metrics: { r, c, paths: dp[r][c] },
      });
    }
  }
  const path: [number, number][] = [];
  let r = rows - 1;
  let c = cols - 1;
  while (r >= 0 && c >= 0 && dp[r][c] > 0) {
    path.push([r, c]);
    if (r === 0 && c === 0) break;
    if (r > 0 && dp[r - 1][c] > 0) r--;
    else c--;
  }
  steps.push({
    id: "done",
    description: `There are ${dp[rows - 1][cols - 1]} paths to the bottom-right cell; one is highlighted.`,
    grid: grid(),
    highlightedCells: path,
    metrics: { paths: dp[rows - 1][cols - 1] },
  });
  return steps;
}

export function knapsackSteps(): VisualizerStep[] {
  const weights = [1, 3, 4, 5];
  const values = [1, 4, 5, 7];
  const capacity = 7;
  const dp = Array<number>(capacity + 1).fill(0);
  const steps: VisualizerStep[] = [
    makeArrayStep("s0", dp, `0/1 knapsack with capacity ${capacity}: dp[c] is the best value achievable with capacity c.`, {
      secondaryArray: weights,
      metrics: { capacity, item: 0 },
    }),
  ];
  for (let i = 0; i < weights.length; i++) {
    for (let c = capacity; c >= weights[i]; c--) {
      const candidate = dp[c - weights[i]] + values[i];
      const improved = candidate > dp[c];
      if (improved) dp[c] = candidate;
      steps.push(
        makeArrayStep("item-" + i + "-cap-" + c, dp, `Item ${i} (weight ${weights[i]}, value ${values[i]}): dp[${c}] = max(${dp[c]}, dp[${c - weights[i]}] + ${values[i]}) = ${dp[c]}.`, {
          activeIndices: [c],
          comparedIndices: [c - weights[i]],
          secondaryArray: values,
          metrics: { item: i, capacity: c, value: dp[c], improved: String(improved) },
        }),
      );
    }
  }
  steps.push(
    makeArrayStep("done", dp, `Best value for capacity ${capacity} is ${dp[capacity]}. Iterate capacities backwards so each item is used once.`, {
      activeIndices: [capacity],
      metrics: { answer: dp[capacity] },
    }),
  );
  return steps;
}

export function permutationsSteps(): VisualizerStep[] {
  const nums = [1, 2, 3];
  const used = Array(nums.length).fill(false);
  const current: number[] = [];
  let count = 0;
  const steps: VisualizerStep[] = [
    {
      id: "s0",
      description: "Permutations: at each position choose any unused element, then undo the choice when backtracking.",
      structureValues: [],
      structureLabel: "Current prefix",
      metrics: { count: 0 },
    },
  ];
  const dfs = () => {
    if (current.length === nums.length) {
      count++;
      steps.push({
        id: "perm-" + count,
        description: `Complete permutation [${current.join(", ")}].`,
        structureValues: [...current],
        structureLabel: "Current prefix",
        metrics: { count, permutation: current.join(",") },
      });
      return;
    }
    for (let i = 0; i < nums.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      current.push(nums[i]);
      steps.push({
        id: "choose-" + nums[i] + "-" + current.length,
        description: `Choose unused element ${nums[i]} for position ${current.length - 1}.`,
        structureValues: [...current],
        structureLabel: "Current prefix",
        activeIndices: [current.length - 1],
        metrics: { count, depth: current.length },
      });
      dfs();
      current.pop();
      used[i] = false;
    }
  };
  dfs();
  steps.push({
    id: "done",
    description: `Generated all ${count} permutations of ${nums.length} elements (${nums.length}!).`,
    structureValues: [],
    structureLabel: "Current prefix",
    metrics: { total: count },
  });
  return steps;
}

export function nQueensSteps(): VisualizerStep[] {
  const n = 4;
  const board = () => Array.from({ length: n }, () => Array<string>(n).fill("."));
  const cells = board();
  const steps: VisualizerStep[] = [
    {
      id: "s0",
      description: "N-Queens: place one queen per row so no two share a column or a diagonal.",
      grid: board(),
      metrics: { solutions: 0, placements: 0 },
    },
  ];
  let solutions = 0;
  let placements = 0;
  const safe = (row: number, col: number) => {
    for (let r = 0; r < row; r++) {
      const c = cells[r].indexOf("Q");
      if (c === col || Math.abs(c - col) === row - r) return false;
    }
    return true;
  };
  const dfs = (row: number) => {
    if (row === n) {
      solutions++;
      steps.push({
        id: "solution-" + solutions,
        description: `Solution ${solutions}: all ${n} queens are placed without attacks.`,
        grid: cells.map((line) => [...line]),
        highlightedCells: Array.from({ length: n }, (_, r) => [r, cells[r].indexOf("Q")] as [number, number]),
        metrics: { solutions, placements },
      });
      return;
    }
    for (let col = 0; col < n; col++) {
      if (!safe(row, col)) continue;
      cells[row][col] = "Q";
      placements++;
      steps.push({
        id: "place-" + row + "-" + col,
        description: `Place a queen at row ${row}, column ${col}: the column and both diagonals are clear.`,
        grid: cells.map((line) => [...line]),
        activeCell: [row, col],
        metrics: { solutions, placements },
      });
      dfs(row + 1);
      cells[row][col] = ".";
      steps.push({
        id: "backtrack-" + row + "-" + col,
        description: `Backtrack: remove the queen at row ${row}, column ${col} and try the next column.`,
        grid: cells.map((line) => [...line]),
        activeCell: [row, col],
        metrics: { solutions, placements },
      });
    }
  };
  dfs(0);
  steps.push({
    id: "done",
    description: `Found ${solutions} solutions for ${n} queens by placing and backtracking row by row.`,
    grid: board(),
    metrics: { solutions, placements },
  });
  return steps;
}

export function kadaneSteps(input?: unknown): VisualizerStep[] {
  const arr = clampArr(input, [-2, 1, -3, 4, -1, 2, 1, -5, 4]);
  const steps: VisualizerStep[] = [
    makeArrayStep("s0", arr, "Kadane's algorithm: track the best subarray ending at i and the best sum seen anywhere.", {
      metrics: { i: 0, current: arr[0], best: arr[0] },
    }),
  ];
  let current = arr[0];
  let best = arr[0];
  let start = 0;
  let bestRange: [number, number] = [0, 0];
  steps.push(
    makeArrayStep("i-0", arr, `Initialize current = best = ${arr[0]}.`, {
      activeIndices: [0],
      metrics: { i: 0, current, best },
    }),
  );
  for (let i = 1; i < arr.length; i++) {
    if (current < 0) {
      current = arr[i];
      start = i;
      steps.push(
        makeArrayStep("restart-" + i, arr, `Current sum ${current} is negative; start a fresh subarray at index ${i}.`, {
          activeIndices: [i],
          metrics: { i, current, best },
        }),
      );
    } else {
      current += arr[i];
      steps.push(
        makeArrayStep("extend-" + i, arr, `Extend the current subarray through index ${i}: sum = ${current}.`, {
          activeIndices: Array.from({ length: i - start + 1 }, (_, k) => start + k),
          metrics: { i, current, best },
        }),
      );
    }
    if (current > best) {
      best = current;
      bestRange = [start, i];
      steps.push(
        makeArrayStep("best-" + i, arr, `New best sum ${best} from index ${start} to ${i}.`, {
          activeIndices: Array.from({ length: i - start + 1 }, (_, k) => start + k),
          metrics: { i, current, best },
        }),
      );
    }
  }
  steps.push(
    makeArrayStep("done", arr, `Maximum subarray sum is ${best}, from index ${bestRange[0]} to ${bestRange[1]}.`, {
      activeIndices: Array.from({ length: bestRange[1] - bestRange[0] + 1 }, (_, k) => bestRange[0] + k),
      metrics: { sum: best, start: bestRange[0], end: bestRange[1] },
    }),
  );
  return steps;
}

const binaryTreeNodes: NonNullable<VisualizerStep["nodes"]> = [
  { id: "8", label: "8", x: 180, y: 40 },
  { id: "3", label: "3", x: 90, y: 110 },
  { id: "10", label: "10", x: 270, y: 110 },
  { id: "1", label: "1", x: 45, y: 185 },
  { id: "6", label: "6", x: 135, y: 185 },
  { id: "14", label: "14", x: 315, y: 185 },
];

const binaryTreeEdges: NonNullable<VisualizerStep["edges"]> = [
  { from: "8", to: "3" },
  { from: "8", to: "10" },
  { from: "3", to: "1" },
  { from: "3", to: "6" },
  { from: "10", to: "14" },
];

export function bstSteps(): VisualizerStep[] {
  const visited: string[] = [];
  const steps: VisualizerStep[] = [
    {
      id: "s0",
      description: "BST insert/search: compare with the current node and go left for smaller values, right for larger ones.",
      nodes: binaryTreeNodes,
      edges: binaryTreeEdges,
      structureValues: [],
      structureLabel: "Compared values",
      metrics: { comparisons: 0 },
    },
  ];
  const walk = (target: number, insert: boolean) => {
    const compared: string[] = [];
    let cursor: string | null = "8";
    while (cursor) {
      const currentId: string = cursor;
      compared.push(currentId);
      visited.push(currentId);
      const value: number = Number(currentId);
      steps.push({
        id: "visit-" + target + "-" + currentId,
        description: `Compare ${target} with node ${value}: ${target === value ? "found it" : target < value ? "go left" : "go right"}.`,
        nodes: withNodeStates(binaryTreeNodes, [currentId], visited),
        edges: withEdgeStates(binaryTreeEdges),
        structureValues: [...compared],
        structureLabel: "Compared values",
        metrics: { target, comparisons: compared.length, insert: String(insert) },
      });
      if (target === value) break;
      const next: NonNullable<VisualizerStep["nodes"]>[number] | undefined = target < value
        ? binaryTreeNodes.find((n) => binaryTreeEdges.some((e) => e.from === currentId && e.to === n.id && Number(n.id) < value))
        : binaryTreeNodes.find((n) => binaryTreeEdges.some((e) => e.from === currentId && e.to === n.id && Number(n.id) > value));
      cursor = next?.id ?? null;
    }
    steps.push({
      id: "result-" + target,
      description: insert ? `Insert ${target} as a new leaf after the last compared node.` : `Search for ${target}: ${compared.includes(String(target)) ? "found" : "not found"}.`,
      nodes: withNodeStates(binaryTreeNodes, [], visited),
      edges: withEdgeStates(binaryTreeEdges),
      structureValues: [...compared],
      structureLabel: "Compared values",
      metrics: { target, insert: String(insert), found: String(compared.includes(String(target))) },
    });
  };
  walk(5, true);
  walk(10, false);
  walk(4, false);
  return steps;
}

export function treeTraversalSteps(): VisualizerStep[] {
  const output: number[] = [];
  const steps: VisualizerStep[] = [
    {
      id: "s0",
      description: "Tree traversals: inorder (left, root, right), preorder (root, left, right), postorder (left, right, root), and level-order by queue.",
      nodes: binaryTreeNodes,
      edges: binaryTreeEdges,
      structureValues: [],
      structureLabel: "Visit order",
      metrics: { visited: 0 },
    },
  ];
  const emit = (id: string, mode: string) => {
    output.push(Number(id));
    steps.push({
      id: mode + "-" + id,
      description: `${mode} visit: node ${id} added to the output sequence.`,
      nodes: withNodeStates(binaryTreeNodes, [id], output.map(String)),
      edges: withEdgeStates(binaryTreeEdges),
      structureValues: [...output],
      structureLabel: "Visit order",
      metrics: { visited: output.length, node: id, mode },
    });
  };
  const inorder = (id: string | null) => {
    if (!id) return;
    inorder(binaryTreeEdges.find((e) => e.from === id && Number(e.to) < Number(id))?.to ?? null);
    emit(id, "inorder");
    inorder(binaryTreeEdges.find((e) => e.from === id && Number(e.to) > Number(id))?.to ?? null);
  };
  const preorder = (id: string | null) => {
    if (!id) return;
    emit(id, "preorder");
    preorder(binaryTreeEdges.find((e) => e.from === id && Number(e.to) < Number(id))?.to ?? null);
    preorder(binaryTreeEdges.find((e) => e.from === id && Number(e.to) > Number(id))?.to ?? null);
  };
  const postorder = (id: string | null) => {
    if (!id) return;
    postorder(binaryTreeEdges.find((e) => e.from === id && Number(e.to) < Number(id))?.to ?? null);
    postorder(binaryTreeEdges.find((e) => e.from === id && Number(e.to) > Number(id))?.to ?? null);
    emit(id, "postorder");
  };
  output.length = 0;
  inorder("8");
  steps.push({ id: "inorder-done", description: `Inorder: [${output.join(", ")}]. For a BST this order is sorted.`, nodes: binaryTreeNodes, edges: binaryTreeEdges, structureValues: [...output], structureLabel: "Inorder result", metrics: { mode: "inorder" } });
  output.length = 0;
  preorder("8");
  steps.push({ id: "preorder-done", description: `Preorder: [${output.join(", ")}]. Root is visited before its subtrees.`, nodes: binaryTreeNodes, edges: binaryTreeEdges, structureValues: [...output], structureLabel: "Preorder result", metrics: { mode: "preorder" } });
  output.length = 0;
  postorder("8");
  steps.push({ id: "postorder-done", description: `Postorder: [${output.join(", ")}]. Root is visited after its subtrees.`, nodes: binaryTreeNodes, edges: binaryTreeEdges, structureValues: [...output], structureLabel: "Postorder result", metrics: { mode: "postorder" } });
  output.length = 0;
  const queue = ["8"];
  while (queue.length) {
    const id = queue.shift()!;
    emit(id, "level-order");
    for (const edge of binaryTreeEdges) {
      if (edge.from === id) queue.push(edge.to);
    }
  }
  steps.push({ id: "level-done", description: `Level-order: [${output.join(", ")}], produced with a queue.`, nodes: binaryTreeNodes, edges: binaryTreeEdges, structureValues: [...output], structureLabel: "Level-order result", metrics: { mode: "level-order" } });
  return steps;
}

export function binaryTreeSteps(): VisualizerStep[] {
  const queue = ["8"];
  const visited: string[] = [];
  const steps: VisualizerStep[] = [
    {
      id: "s0",
      description: "Binary tree BFS: visit a node, enqueue its children, then continue level by level.",
      nodes: binaryTreeNodes,
      edges: binaryTreeEdges,
      structureValues: [],
      structureLabel: "Level-order output",
      metrics: { visited: 0 },
    },
  ];
  while (queue.length) {
    const id = queue.shift()!;
    visited.push(id);
    steps.push({
      id: "visit-" + id,
      description: `Dequeue node ${id} and record its value.`,
      nodes: withNodeStates(binaryTreeNodes, [id], visited),
      edges: withEdgeStates(binaryTreeEdges),
      structureValues: [...visited],
      structureLabel: "Level-order output",
      metrics: { visited: visited.length },
    });
    for (const edge of binaryTreeEdges) {
      if (edge.from === id && !queue.includes(edge.to) && !visited.includes(edge.to)) queue.push(edge.to);
    }
    steps.push({
      id: "enqueue-" + id,
      description: `Enqueue children of ${id}: [${queue.join(", ") || "empty"}].`,
      nodes: withNodeStates(binaryTreeNodes, queue, visited),
      edges: withEdgeStates(binaryTreeEdges),
      structureValues: [...visited],
      structureLabel: "Level-order output",
      metrics: { visited: visited.length, queue: queue.join(",") },
    });
  }
  steps.push({
    id: "done",
    description: `Level-order traversal complete: [${visited.join(", ")}].`,
    nodes: withNodeStates(binaryTreeNodes, [], visited),
    edges: withEdgeStates(binaryTreeEdges),
    structureValues: [...visited],
    structureLabel: "Level-order output",
    metrics: { visited: visited.length },
  });
  return steps;
}
