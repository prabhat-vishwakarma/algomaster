export const solutionOverrides2: Record<string, { cppSolution: string; timeComplexity: string; spaceComplexity: string; explanation: string; exampleOutput?: string; hints?: string[] }> = {
  "kth-largest-element-in-an-array": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findKthLargest(vector<int>& nums, int k) {\n        priority_queue<int, vector<int>, greater<int>> pq;\n        for (int x : nums) {\n            pq.push(x);\n            if ((int)pq.size() > k) pq.pop();\n        }\n        return pq.top();\n    }\n};",
    "timeComplexity": "O(n log k)",
    "spaceComplexity": "O(k)",
    "explanation": "Maintain a min-heap holding only the k largest values seen so far. Every insertion beyond k removes the smallest of those k values, so the heap root is the kth largest element.",
    "exampleOutput": "5"
  },
  "task-scheduler": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int leastInterval(vector<char>& tasks, int n) {\n        vector<int> cnt(26, 0);\n        for (char c : tasks) cnt[c - 'A']++;\n        int mx = *max_element(cnt.begin(), cnt.end());\n        int tied = (int)count(cnt.begin(), cnt.end(), mx);\n        return max((int)tasks.size(), (mx - 1) * (n + 1) + tied);\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "explanation": "Let f be the largest task frequency; its f-1 gaps require at least (f-1)*(cooldown+1) slots. Add the number of tasks tied at frequency f, then take the max with the total task count when idle slots are unnecessary.",
    "exampleOutput": "8"
  },
  "k-closest-points-to-origin": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> kClosest(vector<vector<int>>& points, int k) {\n        priority_queue<pair<int, pair<int, int>>> pq;\n        for (auto& p : points) {\n            int d = p[0] * p[0] + p[1] * p[1];\n            pq.push({d, {p[0], p[1]}});\n            if ((int)pq.size() > k) pq.pop();\n        }\n        vector<vector<int>> ans;\n        while (!pq.empty()) {\n            auto cur = pq.top().second;\n            ans.push_back({cur.first, cur.second});\n            pq.pop();\n        }\n        return ans;\n    }\n};",
    "timeComplexity": "O(n log k)",
    "spaceComplexity": "O(k)",
    "explanation": "Keep a max-heap of the k closest points seen, keyed by squared distance so no floating point is needed. Whenever the heap grows past k, evict the farthest point; the remaining heap contains exactly the answer.",
    "exampleOutput": "[[-2,2]]"
  },
  "number-of-islands": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\n    int m = 0, n = 0;\n    void dfs(vector<vector<char>>& grid, int r, int c) {\n        if (r < 0 || r >= m || c < 0 || c >= n || grid[r][c] != '1') return;\n        grid[r][c] = '0';\n        dfs(grid, r + 1, c);\n        dfs(grid, r - 1, c);\n        dfs(grid, r, c + 1);\n        dfs(grid, r, c - 1);\n    }\npublic:\n    int numIslands(vector<vector<char>>& grid) {\n        m = (int)grid.size();\n        n = m ? (int)grid[0].size() : 0;\n        int count = 0;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (grid[r][c] == '1') {\n                    ++count;\n                    dfs(grid, r, c);\n                }\n            }\n        }\n        return count;\n    }\n};",
    "timeComplexity": "O(m * n)",
    "spaceComplexity": "O(m * n) worst-case recursion",
    "explanation": "Scan the grid and start a DFS whenever unvisited land is found. The DFS sinks every cell in that connected component, so each land cell is visited once and each DFS start corresponds to one island.",
    "exampleOutput": "1"
  },
  "clone-graph": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Node {\npublic:\n    int val;\n    vector<Node*> neighbors;\n    Node() : val(0) {}\n    Node(int v) : val(v) {}\n    Node(int v, vector<Node*> ns) : val(v), neighbors(ns) {}\n};\n\nclass Solution {\n    unordered_map<Node*, Node*> copies;\n    Node* dfs(Node* node) {\n        if (!node) return nullptr;\n        if (copies.count(node)) return copies[node];\n        Node* clone = new Node(node->val);\n        copies[node] = clone;\n        for (Node* next : node->neighbors) clone->neighbors.push_back(dfs(next));\n        return clone;\n    }\npublic:\n    Node* cloneGraph(Node* node) {\n        copies.clear();\n        return dfs(node);\n    }\n};",
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V)",
    "explanation": "DFS from the given node and memoize each original-to-clone mapping before recursing into neighbors. Registering the clone first handles cycles and guarantees each node is copied only once.",
    "exampleOutput": "[[2,4],[1,3],[2,4],[1,3]]"
  },
  "max-area-of-island": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\n    int m = 0, n = 0;\n    int dfs(vector<vector<int>>& grid, int r, int c) {\n        if (r < 0 || r >= m || c < 0 || c >= n || grid[r][c] != 1) return 0;\n        grid[r][c] = 0;\n        return 1 + dfs(grid, r + 1, c) + dfs(grid, r - 1, c)\n                 + dfs(grid, r, c + 1) + dfs(grid, r, c - 1);\n    }\npublic:\n    int maxAreaOfIsland(vector<vector<int>>& grid) {\n        m = (int)grid.size();\n        n = m ? (int)grid[0].size() : 0;\n        int best = 0;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                best = max(best, dfs(grid, r, c));\n            }\n        }\n        return best;\n    }\n};",
    "timeComplexity": "O(m * n)",
    "spaceComplexity": "O(m * n) worst-case recursion",
    "explanation": "Flood-fill each unvisited land component, returning the number of cells it contains. Marking cells as visited during DFS keeps the total work linear in the grid size, and the maximum component size is the answer.",
    "exampleOutput": "6"
  },
  "rotting-oranges": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int orangesRotting(vector<vector<int>>& grid) {\n        int m = (int)grid.size();\n        int n = m ? (int)grid[0].size() : 0;\n        queue<pair<int, int>> q;\n        int fresh = 0;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (grid[r][c] == 1) ++fresh;\n                else if (grid[r][c] == 2) q.push({r, c});\n            }\n        }\n        int dr[4] = {1, -1, 0, 0};\n        int dc[4] = {0, 0, 1, -1};\n        int minutes = 0;\n        while (!q.empty()) {\n            bool changed = false;\n            int sz = (int)q.size();\n            for (int k = 0; k < sz; ++k) {\n                auto [r, c] = q.front();\n                q.pop();\n                for (int d = 0; d < 4; ++d) {\n                    int nr = r + dr[d], nc = c + dc[d];\n                    if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {\n                        grid[nr][nc] = 2;\n                        --fresh;\n                        q.push({nr, nc});\n                        changed = true;\n                    }\n                }\n            }\n            if (!changed) break;\n            ++minutes;\n        }\n        return fresh == 0 ? minutes : -1;\n    }\n};",
    "timeComplexity": "O(m * n)",
    "spaceComplexity": "O(m * n)",
    "explanation": "Run multi-source BFS starting from every initially rotten orange. Each BFS layer is one minute, and counting remaining fresh oranges at the end detects unreachable cells.",
    "exampleOutput": "4"
  },
  "course-schedule": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool canFinish(int numCourses, vector<vector<int>>& prerequisites) {\n        vector<vector<int>> adj(numCourses);\n        vector<int> indeg(numCourses, 0);\n        for (auto& e : prerequisites) {\n            adj[e[1]].push_back(e[0]);\n            ++indeg[e[0]];\n        }\n        queue<int> q;\n        for (int i = 0; i < numCourses; ++i) {\n            if (indeg[i] == 0) q.push(i);\n        }\n        int done = 0;\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n            ++done;\n            for (int v : adj[u]) {\n                if (--indeg[v] == 0) q.push(v);\n            }\n        }\n        return done == numCourses;\n    }\n};",
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V + E)",
    "explanation": "Build the prerequisite graph and apply Kahn's topological sort. If every course is removed, the graph is acyclic and all courses can be finished; otherwise a cycle blocks some courses.",
    "exampleOutput": "true"
  },
  "course-schedule-ii": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> findOrder(int numCourses, vector<vector<int>>& prerequisites) {\n        vector<vector<int>> adj(numCourses);\n        vector<int> indeg(numCourses, 0);\n        for (auto& e : prerequisites) {\n            adj[e[1]].push_back(e[0]);\n            ++indeg[e[0]];\n        }\n        queue<int> q;\n        for (int i = 0; i < numCourses; ++i) {\n            if (indeg[i] == 0) q.push(i);\n        }\n        vector<int> order;\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n            order.push_back(u);\n            for (int v : adj[u]) {\n                if (--indeg[v] == 0) q.push(v);\n            }\n        }\n        if ((int)order.size() != numCourses) return {};\n        return order;\n    }\n};",
    "timeComplexity": "O(V + E)",
    "spaceComplexity": "O(V + E)",
    "explanation": "Kahn's algorithm repeatedly takes courses with no unmet prerequisites and appends them to the order. If fewer than V courses are emitted, a cycle exists and no valid order is possible.",
    "exampleOutput": "[0,2,1,3]"
  },
  "number-of-provinces": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass DSU {\n    vector<int> parent, rankv;\npublic:\n    DSU(int n) : parent(n), rankv(n, 0) {\n        iota(parent.begin(), parent.end(), 0);\n    }\n    int find(int x) {\n        return parent[x] == x ? x : parent[x] = find(parent[x]);\n    }\n    bool unite(int a, int b) {\n        a = find(a);\n        b = find(b);\n        if (a == b) return false;\n        if (rankv[a] < rankv[b]) swap(a, b);\n        parent[b] = a;\n        if (rankv[a] == rankv[b]) ++rankv[a];\n        return true;\n    }\n};\n\nclass Solution {\npublic:\n    int findCircleNum(vector<vector<int>>& isConnected) {\n        int n = (int)isConnected.size();\n        DSU dsu(n);\n        for (int i = 0; i < n; ++i) {\n            for (int j = i + 1; j < n; ++j) {\n                if (isConnected[i][j]) dsu.unite(i, j);\n            }\n        }\n        int provinces = 0;\n        for (int i = 0; i < n; ++i) {\n            if (dsu.find(i) == i) ++provinces;\n        }\n        return provinces;\n    }\n};",
    "timeComplexity": "O(n^2 alpha(n))",
    "spaceComplexity": "O(n)",
    "explanation": "Union every pair connected by the adjacency matrix with a disjoint-set union structure. The number of distinct DSU roots after all unions is exactly the number of connected provinces.",
    "exampleOutput": "2"
  },
  "redundant-connection": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass DSU {\n    vector<int> parent, rankv;\npublic:\n    DSU(int n) : parent(n + 1), rankv(n + 1, 0) {\n        iota(parent.begin(), parent.end(), 0);\n    }\n    int find(int x) {\n        return parent[x] == x ? x : parent[x] = find(parent[x]);\n    }\n    bool unite(int a, int b) {\n        a = find(a);\n        b = find(b);\n        if (a == b) return false;\n        if (rankv[a] < rankv[b]) swap(a, b);\n        parent[b] = a;\n        if (rankv[a] == rankv[b]) ++rankv[a];\n        return true;\n    }\n};\n\nclass Solution {\npublic:\n    vector<int> findRedundantConnection(vector<vector<int>>& edges) {\n        DSU dsu((int)edges.size());\n        for (auto& e : edges) {\n            if (!dsu.unite(e[0], e[1])) return e;\n        }\n        return {};\n    }\n};",
    "timeComplexity": "O(n alpha(n))",
    "spaceComplexity": "O(n)",
    "explanation": "Process edges in order and union their endpoints. The first edge whose endpoints are already in the same set closes a cycle and is the redundant edge that can be removed.",
    "exampleOutput": "[2,3]"
  },
  "network-delay-time": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int networkDelayTime(vector<vector<int>>& times, int n, int k) {\n        vector<vector<pair<int, int>>> adj(n + 1);\n        for (auto& t : times) adj[t[0]].push_back({t[1], t[2]});\n        const int INF = INT_MAX;\n        vector<int> dist(n + 1, INF);\n        dist[k] = 0;\n        priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;\n        pq.push({0, k});\n        while (!pq.empty()) {\n            auto [d, u] = pq.top();\n            pq.pop();\n            if (d != dist[u]) continue;\n            for (auto [v, w] : adj[u]) {\n                if (d + w < dist[v]) {\n                    dist[v] = d + w;\n                    pq.push({dist[v], v});\n                }\n            }\n        }\n        int ans = *max_element(dist.begin() + 1, dist.end());\n        return ans == INF ? -1 : ans;\n    }\n};",
    "timeComplexity": "O((n + E) log n)",
    "spaceComplexity": "O(n + E)",
    "explanation": "Run Dijkstra's algorithm from the source node and record the shortest travel time to every node. The maximum finalized distance is the time for the signal to reach all nodes, or -1 if some node remains unreachable.",
    "exampleOutput": "2"
  },
  "min-cost-to-connect-all-points": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minCostConnectPoints(vector<vector<int>>& points) {\n        int n = (int)points.size();\n        vector<int> minDist(n, INT_MAX);\n        vector<char> used(n, false);\n        minDist[0] = 0;\n        int total = 0;\n        for (int it = 0; it < n; ++it) {\n            int u = -1;\n            for (int i = 0; i < n; ++i) {\n                if (!used[i] && (u == -1 || minDist[i] < minDist[u])) u = i;\n            }\n            used[u] = true;\n            total += minDist[u];\n            for (int v = 0; v < n; ++v) {\n                if (!used[v]) {\n                    int d = abs(points[u][0] - points[v][0]) + abs(points[u][1] - points[v][1]);\n                    minDist[v] = min(minDist[v], d);\n                }\n            }\n        }\n        return total;\n    }\n};",
    "timeComplexity": "O(n^2)",
    "spaceComplexity": "O(n)",
    "explanation": "Use Prim's algorithm on the complete graph whose edge weights are Manhattan distances. Repeatedly add the unused point with the smallest connecting distance and update the best distances to the remaining points.",
    "exampleOutput": "20"
  },
  "cheapest-flights-within-k-stops": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findCheapestPrice(int n, vector<vector<int>>& flights, int src, int dst, int k) {\n        const int INF = INT_MAX;\n        vector<int> dist(n, INF);\n        dist[src] = 0;\n        for (int stop = 0; stop <= k; ++stop) {\n            vector<int> prev = dist;\n            for (auto& f : flights) {\n                if (prev[f[0]] != INF && prev[f[0]] + f[2] < dist[f[1]]) {\n                    dist[f[1]] = prev[f[0]] + f[2];\n                }\n            }\n        }\n        return dist[dst] == INF ? -1 : dist[dst];\n    }\n};",
    "timeComplexity": "O(k * E)",
    "spaceComplexity": "O(n)",
    "explanation": "Run at most k+1 rounds of Bellman-Ford relaxation, using a snapshot of the previous round so each round adds at most one extra flight. This enforces the stop limit while finding the cheapest route.",
    "exampleOutput": "200"
  },
  "climbing-stairs": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int climbStairs(int n) {\n        if (n <= 2) return n;\n        int a = 1, b = 2;\n        for (int i = 3; i <= n; ++i) {\n            int c = a + b;\n            a = b;\n            b = c;\n        }\n        return b;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "explanation": "The number of ways to reach step i is ways[i-1] + ways[i-2], since the last move is either a one-step or two-step climb. Two rolling variables compute this Fibonacci recurrence without storing the full table.",
    "exampleOutput": "3"
  },
  "house-robber": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int rob(vector<int>& nums) {\n        int take = 0, skip = 0;\n        for (int x : nums) {\n            int nextTake = skip + x;\n            skip = max(skip, take);\n            take = nextTake;\n        }\n        return max(take, skip);\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "explanation": "Track the best total when the current house is robbed versus skipped. For each house, robbing uses the previous skip value and skipping uses the previous maximum, which yields the optimal non-adjacent selection.",
    "exampleOutput": "12"
  },
  "house-robber-ii": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\n    int robRange(vector<int>& nums, int lo, int hi) {\n        int take = 0, skip = 0;\n        for (int i = lo; i <= hi; ++i) {\n            int nextTake = skip + nums[i];\n            skip = max(skip, take);\n            take = nextTake;\n        }\n        return max(take, skip);\n    }\npublic:\n    int rob(vector<int>& nums) {\n        int n = (int)nums.size();\n        if (n == 1) return nums[0];\n        return max(robRange(nums, 0, n - 2), robRange(nums, 1, n - 1));\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "explanation": "Because the houses form a circle, the first and last cannot both be robbed. Solve the linear house-robber problem twice: once excluding the last house and once excluding the first, then take the larger result.",
    "exampleOutput": "3"
  },
  "longest-palindromic-substring": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string longestPalindrome(string s) {\n        int n = (int)s.size();\n        if (n == 0) return string();\n        int bestL = 0, bestLen = 1;\n        auto expand = [&](int l, int r) {\n            while (l >= 0 && r < n && s[l] == s[r]) {\n                --l;\n                ++r;\n            }\n            return pair<int, int>{l + 1, r - l - 1};\n        };\n        for (int i = 0; i < n; ++i) {\n            auto odd = expand(i, i);\n            auto even = expand(i, i + 1);\n            if (odd.second > bestLen) {\n                bestL = odd.first;\n                bestLen = odd.second;\n            }\n            if (even.second > bestLen) {\n                bestL = even.first;\n                bestLen = even.second;\n            }\n        }\n        return s.substr(bestL, bestLen);\n    }\n};",
    "timeComplexity": "O(n^2)",
    "spaceComplexity": "O(1)",
    "explanation": "Every palindrome has a center, so try all n single-character and n two-character centers and expand while the endpoints match. Track the longest interval found and return its substring.",
    "exampleOutput": "bab"
  },
  "palindromic-substrings": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int countSubstrings(string s) {\n        int n = (int)s.size(), ans = 0;\n        auto expand = [&](int l, int r) {\n            int count = 0;\n            while (l >= 0 && r < n && s[l] == s[r]) {\n                ++count;\n                --l;\n                ++r;\n            }\n            return count;\n        };\n        for (int i = 0; i < n; ++i) {\n            ans += expand(i, i) + expand(i, i + 1);\n        }\n        return ans;\n    }\n};",
    "timeComplexity": "O(n^2)",
    "spaceComplexity": "O(1)",
    "explanation": "Expand around every possible odd and even center, counting each successful expansion as one distinct palindromic substring. This enumerates every palindrome exactly once by its center.",
    "exampleOutput": "6"
  },
  "coin-change": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int coinChange(vector<int>& coins, int amount) {\n        vector<int> dp(amount + 1, amount + 1);\n        dp[0] = 0;\n        for (int coin : coins) {\n            for (int sum = coin; sum <= amount; ++sum) {\n                dp[sum] = min(dp[sum], dp[sum - coin] + 1);\n            }\n        }\n        return dp[amount] > amount ? -1 : dp[amount];\n    }\n};",
    "timeComplexity": "O(amount * coins.length)",
    "spaceComplexity": "O(amount)",
    "explanation": "Use unbounded knapsack DP where dp[x] is the fewest coins needed for amount x. Iterating sums upward for each coin allows the same denomination to be reused, and an unreachable sentinel marks impossibility.",
    "exampleOutput": "3"
  },
  "maximum-product-subarray": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int maxProduct(vector<int>& nums) {\n        int mn = nums[0], mx = nums[0], ans = nums[0];\n        for (int i = 1; i < (int)nums.size(); ++i) {\n            int a = nums[i] * mn, b = nums[i] * mx;\n            mn = min(nums[i], min(a, b));\n            mx = max(nums[i], max(a, b));\n            ans = max(ans, mx);\n        }\n        return ans;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "explanation": "Track both the smallest and largest product ending at each position because a negative value can flip a small product into a large one. Candidate products are x, x*previousMin, and x*previousMax, and the maximum seen is the answer.",
    "exampleOutput": "6"
  },
  "word-break": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool wordBreak(string s, vector<string>& wordDict) {\n        unordered_set<string> words(wordDict.begin(), wordDict.end());\n        int n = (int)s.size(), maxLen = 0;\n        for (auto& word : wordDict) maxLen = max(maxLen, (int)word.size());\n        vector<char> dp(n + 1, false);\n        dp[0] = true;\n        for (int i = 1; i <= n; ++i) {\n            for (int len = 1; len <= maxLen && len <= i && !dp[i]; ++len) {\n                if (dp[i - len] && words.count(s.substr(i - len, len))) dp[i] = true;\n            }\n        }\n        return dp[n];\n    }\n};",
    "timeComplexity": "O(n * L^2) where L is the longest dictionary word",
    "spaceComplexity": "O(n + totalDictionaryCharacters)",
    "explanation": "Let dp[i] mean the prefix s[0..i-1] can be segmented into dictionary words. For each end position, test shorter suffixes against the dictionary and set dp[i] when a reachable split is found.",
    "exampleOutput": "true"
  },
  "longest-increasing-subsequence": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int lengthOfLIS(vector<int>& nums) {\n        vector<int> tails;\n        for (int x : nums) {\n            auto it = lower_bound(tails.begin(), tails.end(), x);\n            if (it == tails.end()) tails.push_back(x);\n            else *it = x;\n        }\n        return (int)tails.size();\n    }\n};",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n)",
    "explanation": "Keep tails[len-1] as the smallest possible ending value of an increasing subsequence of length len. Binary search finds the first tail not less than x, either appending a new length or improving an existing one.",
    "exampleOutput": "4"
  },
  "unique-paths": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int uniquePaths(int m, int n) {\n        vector<int> dp(n, 1);\n        for (int r = 1; r < m; ++r) {\n            for (int c = 1; c < n; ++c) dp[c] += dp[c - 1];\n        }\n        return dp[n - 1];\n    }\n};",
    "timeComplexity": "O(m * n)",
    "spaceComplexity": "O(n)",
    "explanation": "Paths to a cell equal paths from above plus paths from the left. A one-row DP array keeps the running value from above, and each left-to-right update adds the value from the left.",
    "exampleOutput": "28"
  },
  "longest-common-subsequence": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int longestCommonSubsequence(string text1, string text2) {\n        int m = (int)text1.size(), n = (int)text2.size();\n        vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));\n        for (int i = 1; i <= m; ++i) {\n            for (int j = 1; j <= n; ++j) {\n                if (text1[i - 1] == text2[j - 1]) dp[i][j] = dp[i - 1][j - 1] + 1;\n                else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);\n            }\n        }\n        return dp[m][n];\n    }\n};",
    "timeComplexity": "O(m * n)",
    "spaceComplexity": "O(m * n)",
    "explanation": "Define dp[i][j] as the longest common subsequence of the first i characters of text1 and first j characters of text2. Matching characters extend the diagonal; otherwise take the best value from above or the left.",
    "exampleOutput": "3"
  },
  "partition-equal-subset-sum": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool canPartition(vector<int>& nums) {\n        int total = accumulate(nums.begin(), nums.end(), 0);\n        if (total % 2) return false;\n        int target = total / 2;\n        vector<char> dp(target + 1, false);\n        dp[0] = true;\n        for (int x : nums) {\n            for (int sum = target; sum >= x; --sum) {\n                dp[sum] = dp[sum] || dp[sum - x];\n            }\n        }\n        return dp[target];\n    }\n};",
    "timeComplexity": "O(n * target)",
    "spaceComplexity": "O(target)",
    "explanation": "An equal partition requires a subset summing to total/2. Use 0/1 knapsack DP over achievable sums, iterating sums downward so each number is used at most once.",
    "exampleOutput": "true"
  },
  "subsets": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> subsets(vector<int>& nums) {\n        vector<vector<int>> ans;\n        vector<int> path;\n        function<void(int)> dfs = [&](int start) {\n            ans.push_back(path);\n            for (int i = start; i < (int)nums.size(); ++i) {\n                path.push_back(nums[i]);\n                dfs(i + 1);\n                path.pop_back();\n            }\n        };\n        dfs(0);\n        return ans;\n    }\n};",
    "timeComplexity": "O(n * 2^n)",
    "spaceComplexity": "O(n) extra",
    "explanation": "At each index choose to include or exclude the element and recurse past it. Recording the current path at every call produces each of the 2^n subsets exactly once.",
    "exampleOutput": "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]"
  },
  "permutations": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> permute(vector<int>& nums) {\n        vector<vector<int>> ans;\n        vector<int> path;\n        vector<char> used(nums.size(), false);\n        function<void()> dfs = [&]() {\n            if ((int)path.size() == (int)nums.size()) {\n                ans.push_back(path);\n                return;\n            }\n            for (int i = 0; i < (int)nums.size(); ++i) {\n                if (used[i]) continue;\n                used[i] = true;\n                path.push_back(nums[i]);\n                dfs();\n                path.pop_back();\n                used[i] = false;\n            }\n        };\n        dfs();\n        return ans;\n    }\n};",
    "timeComplexity": "O(n * n!)",
    "spaceComplexity": "O(n)",
    "explanation": "Build permutations one position at a time by choosing any unused element. The used array prevents repetition, and every complete path is one of the n! valid orderings.",
    "exampleOutput": "6 permutations"
  },
  "combination-sum": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> combinationSum(vector<int>& candidates, int target) {\n        sort(candidates.begin(), candidates.end());\n        vector<vector<int>> ans;\n        vector<int> path;\n        function<void(int, int)> dfs = [&](int start, int remaining) {\n            if (remaining == 0) {\n                ans.push_back(path);\n                return;\n            }\n            for (int i = start; i < (int)candidates.size() && candidates[i] <= remaining; ++i) {\n                path.push_back(candidates[i]);\n                dfs(i, remaining - candidates[i]);\n                path.pop_back();\n            }\n        };\n        dfs(0, target);\n        return ans;\n    }\n};",
    "timeComplexity": "O(n * 2^(target / minCandidate))",
    "spaceComplexity": "O(target / minCandidate)",
    "explanation": "DFS tries each candidate from a start index and keeps the same index on recursion because values may be reused. Sorting allows early stopping once the candidate exceeds the remaining target.",
    "exampleOutput": "[[2,2,3],[7]]"
  },
  "word-search": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\n    int m = 0, n = 0;\n    bool dfs(vector<vector<char>>& board, int r, int c, const string& word, int k) {\n        if (r < 0 || r >= m || c < 0 || c >= n || board[r][c] != word[k]) return false;\n        if (k == (int)word.size() - 1) return true;\n        char saved = board[r][c];\n        board[r][c] = '#';\n        int dr[4] = {1, -1, 0, 0};\n        int dc[4] = {0, 0, 1, -1};\n        bool found = false;\n        for (int d = 0; d < 4; ++d) {\n            if (dfs(board, r + dr[d], c + dc[d], word, k + 1)) {\n                found = true;\n                break;\n            }\n        }\n        board[r][c] = saved;\n        return found;\n    }\npublic:\n    bool exist(vector<vector<char>>& board, string word) {\n        if (word.empty()) return true;\n        m = (int)board.size();\n        n = m ? (int)board[0].size() : 0;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (dfs(board, r, c, word, 0)) return true;\n            }\n        }\n        return false;\n    }\n};",
    "timeComplexity": "O(m * n * 3^L)",
    "spaceComplexity": "O(L) recursion",
    "explanation": "Start DFS from every matching cell and walk to adjacent cells matching the next character. Temporarily marking the current cell prevents reuse within one path, and backtracking restores it for other paths.",
    "exampleOutput": "true"
  },
  "n-queens": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\n    void dfs(int row, int n, vector<string>& board, vector<int>& cols,\n             vector<int>& diag1, vector<int>& diag2, vector<vector<string>>& ans) {\n        if (row == n) {\n            ans.push_back(board);\n            return;\n        }\n        for (int col = 0; col < n; ++col) {\n            if (cols[col] || diag1[row + col] || diag2[row - col + n - 1]) continue;\n            board[row][col] = 'Q';\n            cols[col] = diag1[row + col] = diag2[row - col + n - 1] = 1;\n            dfs(row + 1, n, board, cols, diag1, diag2, ans);\n            cols[col] = diag1[row + col] = diag2[row - col + n - 1] = 0;\n            board[row][col] = '.';\n        }\n    }\npublic:\n    vector<vector<string>> solveNQueens(int n) {\n        vector<vector<string>> ans;\n        vector<string> board(n, string(n, '.'));\n        vector<int> cols(n, 0), diag1(2 * n, 0), diag2(2 * n, 0);\n        dfs(0, n, board, cols, diag1, diag2, ans);\n        return ans;\n    }\n};",
    "timeComplexity": "O(n!)",
    "spaceComplexity": "O(n^2) including output",
    "explanation": "Place one queen per row and use boolean arrays to reject columns and both diagonal directions in O(1). Backtracking after each placement enumerates all non-attacking configurations.",
    "exampleOutput": "2"
  },
  "sudoku-solver": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void solveSudoku(vector<vector<char>>& board) {\n        int rows[9] = {0}, cols[9] = {0}, boxes[9] = {0};\n        vector<pair<int, int>> empty;\n        for (int r = 0; r < 9; ++r) {\n            for (int c = 0; c < 9; ++c) {\n                if (board[r][c] == '.') {\n                    empty.push_back({r, c});\n                } else {\n                    int d = board[r][c] - '1';\n                    int bit = 1 << d;\n                    rows[r] |= bit;\n                    cols[c] |= bit;\n                    boxes[(r / 3) * 3 + c / 3] |= bit;\n                }\n            }\n        }\n        function<bool(int)> dfs = [&](int idx) {\n            if (idx == (int)empty.size()) return true;\n            auto [r, c] = empty[idx];\n            int b = (r / 3) * 3 + c / 3;\n            for (int d = 0; d < 9; ++d) {\n                int bit = 1 << d;\n                if (rows[r] & bit || cols[c] & bit || boxes[b] & bit) continue;\n                board[r][c] = char('1' + d);\n                rows[r] |= bit;\n                cols[c] |= bit;\n                boxes[b] |= bit;\n                if (dfs(idx + 1)) return true;\n                rows[r] ^= bit;\n                cols[c] ^= bit;\n                boxes[b] ^= bit;\n                board[r][c] = '.';\n            }\n            return false;\n        };\n        dfs(0);\n    }\n};",
    "timeComplexity": "O(9^E)",
    "spaceComplexity": "O(E)",
    "explanation": "Bitmasks track which digits are already used in each row, column, and 3x3 box. Backtracking tries only legal digits for each empty cell, so invalid branches are pruned immediately.",
    "hints": ["E is the number of empty cells, bounded by 81 for a 9x9 board."]
  },
  "jump-game": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    bool canJump(vector<int>& nums) {\n        int farthest = 0;\n        for (int i = 0; i < (int)nums.size(); ++i) {\n            if (i > farthest) return false;\n            farthest = max(farthest, i + nums[i]);\n        }\n        return true;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "explanation": "Maintain the farthest index reachable from any position scanned so far. If the loop reaches a position beyond that boundary, the last index cannot be reached; otherwise the scan succeeds.",
    "exampleOutput": "true"
  },
  "jump-game-ii": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int jump(vector<int>& nums) {\n        int n = (int)nums.size();\n        if (n <= 1) return 0;\n        int jumps = 0, currentEnd = 0, farthest = 0;\n        for (int i = 0; i < n - 1; ++i) {\n            farthest = max(farthest, i + nums[i]);\n            if (i == currentEnd) {\n                ++jumps;\n                currentEnd = farthest;\n            }\n        }\n        return jumps;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "explanation": "Treat jump lengths as BFS levels: currentEnd is the boundary of the current level and farthest is the boundary reachable in one more jump. Incrementing jumps when the scan reaches currentEnd gives the minimum number of jumps.",
    "exampleOutput": "2"
  },
  "merge-intervals": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> merge(vector<vector<int>>& intervals) {\n        sort(intervals.begin(), intervals.end());\n        vector<vector<int>> ans;\n        for (auto& interval : intervals) {\n            if (ans.empty() || interval[0] > ans.back()[1]) {\n                ans.push_back(interval);\n            } else {\n                ans.back()[1] = max(ans.back()[1], interval[1]);\n            }\n        }\n        return ans;\n    }\n};",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n) for output",
    "explanation": "Sort intervals by start time, then scan left to right. If the next interval starts before or at the current end, extend the current interval; otherwise append it as a new merged interval.",
    "exampleOutput": "[[1,6],[8,10],[15,18]]"
  },
  "non-overlapping-intervals": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int eraseOverlapIntervals(vector<vector<int>>& intervals) {\n        sort(intervals.begin(), intervals.end(), [](const vector<int>& a, const vector<int>& b) {\n            return a[1] < b[1];\n        });\n        int removals = 0;\n        int lastEnd = INT_MIN;\n        for (auto& interval : intervals) {\n            if (interval[0] < lastEnd) {\n                ++removals;\n            } else {\n                lastEnd = interval[1];\n            }\n        }\n        return removals;\n    }\n};",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(1) extra",
    "explanation": "Sort by end time and greedily keep each interval that starts after the previously kept interval ends. Whenever an interval overlaps, removing it is optimal because it has the largest end among the conflicting choices.",
    "exampleOutput": "1"
  },
  "gas-station": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int canCompleteCircuit(vector<int>& gas, vector<int>& cost) {\n        int total = 0, tank = 0, start = 0;\n        for (int i = 0; i < (int)gas.size(); ++i) {\n            int diff = gas[i] - cost[i];\n            total += diff;\n            tank += diff;\n            if (tank < 0) {\n                start = i + 1;\n                tank = 0;\n            }\n        }\n        return total >= 0 ? start : -1;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "explanation": "If total gas is less than total cost, no circuit exists. Otherwise reset the starting station whenever the running tank goes negative; the station after that failure is the first possible start, and the positive total guarantees completion.",
    "exampleOutput": "3"
  },
  "single-number": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int singleNumber(vector<int>& nums) {\n        int ans = 0;\n        for (int x : nums) ans ^= x;\n        return ans;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "explanation": "XOR is commutative, associative, and cancels equal values because x ^ x is zero. XORing every number leaves only the value that appears once.",
    "exampleOutput": "4"
  },
  "number-of-1-bits": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int hammingWeight(uint32_t n) {\n        int count = 0;\n        while (n) {\n            n &= n - 1;\n            ++count;\n        }\n        return count;\n    }\n};",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "explanation": "The operation n & (n - 1) clears the lowest set bit of n. Repeating it until n becomes zero counts exactly the number of one bits in the 32-bit word.",
    "exampleOutput": "3"
  },
  "counting-bits": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> countBits(int n) {\n        vector<int> ans(n + 1, 0);\n        for (int i = 1; i <= n; ++i) {\n            ans[i] = ans[i >> 1] + (i & 1);\n        }\n        return ans;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n) output",
    "explanation": "Shifting i right by one removes its lowest bit, so popcount(i) equals popcount(i/2) plus the removed bit. This recurrence fills the answer in increasing order using already computed values.",
    "exampleOutput": "[0,1,1,2,1,2]"
  },
  "reverse-bits": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    uint32_t reverseBits(uint32_t n) {\n        uint32_t ans = 0;\n        for (int i = 0; i < 32; ++i) {\n            ans = (ans << 1) | (n & 1);\n            n >>= 1;\n        }\n        return ans;\n    }\n};",
    "timeComplexity": "O(1)",
    "spaceComplexity": "O(1)",
    "explanation": "Process the 32 bits of n from least significant to most significant and append each bit to the low end of the result. Shifting the result left each time places the original low bits into reversed positions.",
    "exampleOutput": "964176192"
  },
  "missing-number": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int missingNumber(vector<int>& nums) {\n        int ans = (int)nums.size();\n        for (int i = 0; i < (int)nums.size(); ++i) {\n            ans ^= i;\n            ans ^= nums[i];\n        }\n        return ans;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "explanation": "XOR all indices 0..n together with all array values. Every present value cancels with its index, leaving exactly the missing number from the range.",
    "exampleOutput": "2"
  },
  "add-binary": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string addBinary(string a, string b) {\n        int i = (int)a.size() - 1, j = (int)b.size() - 1, carry = 0;\n        string result;\n        while (i >= 0 || j >= 0 || carry) {\n            int sum = carry;\n            if (i >= 0) sum += a[i--] - '0';\n            if (j >= 0) sum += b[j--] - '0';\n            result.push_back(char('0' + sum % 2));\n            carry = sum / 2;\n        }\n        reverse(result.begin(), result.end());\n        return result;\n    }\n};",
    "timeComplexity": "O(max(|a|, |b|))",
    "spaceComplexity": "O(max(|a|, |b|))",
    "explanation": "Add digits from right to left while carrying overflow into the next position. The loop also handles a final carry, and reversing the accumulated digits produces the correct binary sum.",
    "exampleOutput": "100"
  },
  "plus-one": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> plusOne(vector<int>& digits) {\n        for (int i = (int)digits.size() - 1; i >= 0; --i) {\n            if (digits[i] < 9) {\n                ++digits[i];\n                return digits;\n            }\n            digits[i] = 0;\n        }\n        digits.insert(digits.begin(), 1);\n        return digits;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1) extra",
    "explanation": "Add one to the last digit and propagate carry leftward until a digit less than nine is found. If every digit was nine, all become zero and a new leading one is inserted.",
    "exampleOutput": "[1,2,4]"
  },
  "happy-number": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\n    int nextValue(int n) {\n        int sum = 0;\n        while (n > 0) {\n            int d = n % 10;\n            sum += d * d;\n            n /= 10;\n        }\n        return sum;\n    }\npublic:\n    bool isHappy(int n) {\n        int slow = n, fast = n;\n        do {\n            slow = nextValue(slow);\n            fast = nextValue(nextValue(fast));\n        } while (slow != fast);\n        return slow == 1;\n    }\n};",
    "timeComplexity": "O(log n)",
    "spaceComplexity": "O(1)",
    "explanation": "Apply the digit-square-sum repeatedly while using Floyd's slow/fast pointers to detect a cycle. Reaching 1 means the number is happy; any other repeated value means the sequence is trapped in a cycle.",
    "exampleOutput": "true"
  },
  "powx-n": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    double myPow(double x, int n) {\n        long long exponent = n;\n        if (exponent < 0) {\n            x = 1 / x;\n            exponent = -exponent;\n        }\n        double result = 1.0;\n        while (exponent > 0) {\n            if (exponent & 1) result *= x;\n            x *= x;\n            exponent >>= 1;\n        }\n        return result;\n    }\n};",
    "timeComplexity": "O(log |n|)",
    "spaceComplexity": "O(1)",
    "explanation": "Use binary exponentiation: square the base each iteration and multiply the result only when the current exponent bit is set. Converting n to long long avoids overflow when negating INT_MIN.",
    "exampleOutput": "1024.0"
  },
  "sqrtx": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int mySqrt(int x) {\n        long long lo = 0, hi = x, answer = 0;\n        while (lo <= hi) {\n            long long mid = lo + (hi - lo) / 2;\n            if (mid * mid <= x) {\n                answer = mid;\n                lo = mid + 1;\n            } else {\n                hi = mid - 1;\n            }\n        }\n        return (int)answer;\n    }\n};",
    "timeComplexity": "O(log x)",
    "spaceComplexity": "O(1)",
    "explanation": "Binary search for the largest integer m whose square is at most x. Using long long for the square prevents overflow for values near the 32-bit limit.",
    "exampleOutput": "2"
  },
  "climbing-stairs-min-cost": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int minCostClimbingStairs(vector<int>& cost) {\n        int n = (int)cost.size();\n        int a = cost[0], b = cost[1];\n        for (int i = 2; i < n; ++i) {\n            int c = cost[i] + min(a, b);\n            a = b;\n            b = c;\n        }\n        return min(a, b);\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "explanation": "Let dp[i] be the minimum cost to stand on step i, equal to cost[i] plus the cheaper of dp[i-1] and dp[i-2]. Since the top can be reached from either of the last two steps, return their minimum.",
    "exampleOutput": "15"
  },
  "fibonacci-number": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int fib(int n) {\n        if (n < 2) return n;\n        int a = 0, b = 1;\n        for (int i = 2; i <= n; ++i) {\n            int c = a + b;\n            a = b;\n            b = c;\n        }\n        return b;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "explanation": "Iterate the Fibonacci recurrence F(i) = F(i-1) + F(i-2) with two rolling variables. This avoids exponential recursion and uses constant memory.",
    "exampleOutput": "8"
  },
  "last-stone-weight": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int lastStoneWeight(vector<int>& stones) {\n        priority_queue<int> pq;\n        for (int x : stones) pq.push(x);\n        while (pq.size() > 1) {\n            int a = pq.top();\n            pq.pop();\n            int b = pq.top();\n            pq.pop();\n            if (a != b) pq.push(a - b);\n        }\n        return pq.empty() ? 0 : pq.top();\n    }\n};",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n)",
    "explanation": "A max-heap always supplies the two heaviest stones for the next smash. Pushing back their difference simulates the process efficiently until zero or one stone remains.",
    "exampleOutput": "1"
  },
  "kth-largest-stream": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass KthLargest {\n    int k;\n    priority_queue<int, vector<int>, greater<int>> heap;\npublic:\n    KthLargest(int k, vector<int>& nums) : k(k) {\n        for (int x : nums) add(x);\n    }\n    int add(int val) {\n        heap.push(val);\n        if ((int)heap.size() > k) heap.pop();\n        return heap.top();\n    }\n};",
    "timeComplexity": "O(n log k) constructor; O(log k) add",
    "spaceComplexity": "O(k)",
    "explanation": "A min-heap of size k stores the k largest values in the stream. Adding a value pushes it and discards the heap minimum if necessary, leaving the kth largest at the root after every operation.",
    "exampleOutput": "4"
  },
  "implement-trie-prefix-tree": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Trie {\n    struct Node {\n        array<Node*, 26> next;\n        bool word;\n        Node() : word(false) {\n            next.fill(nullptr);\n        }\n    };\n    Node* root;\n    Node* findNode(const string& text) {\n        Node* cur = root;\n        for (char c : text) {\n            int i = c - 'a';\n            if (!cur->next[i]) return nullptr;\n            cur = cur->next[i];\n        }\n        return cur;\n    }\npublic:\n    Trie() {\n        root = new Node();\n    }\n    void insert(string word) {\n        Node* cur = root;\n        for (char c : word) {\n            int i = c - 'a';\n            if (!cur->next[i]) cur->next[i] = new Node();\n            cur = cur->next[i];\n        }\n        cur->word = true;\n    }\n    bool search(string word) {\n        Node* node = findNode(word);\n        return node != nullptr && node->word;\n    }\n    bool startsWith(string prefix) {\n        return findNode(prefix) != nullptr;\n    }\n};",
    "timeComplexity": "O(L) per operation",
    "spaceComplexity": "O(total inserted characters * 26)",
    "explanation": "Each trie node stores 26 child pointers and a flag marking a complete word. Insert walks character by character creating missing nodes, while search and startsWith follow the same path and check different end conditions.",
    "exampleOutput": "true"
  },
  "word-search-ii": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct TrieNode {\n    array<TrieNode*, 26> next;\n    string word;\n    TrieNode() {\n        next.fill(nullptr);\n    }\n};\n\nclass Solution {\n    int m = 0, n = 0;\n    void dfs(vector<vector<char>>& board, int r, int c, TrieNode* node, vector<string>& ans) {\n        if (r < 0 || r >= m || c < 0 || c >= n) return;\n        int i = board[r][c] - 'a';\n        if (i < 0 || i >= 26 || !node->next[i]) return;\n        node = node->next[i];\n        if (!node->word.empty()) {\n            ans.push_back(node->word);\n            node->word.clear();\n        }\n        char saved = board[r][c];\n        board[r][c] = '#';\n        dfs(board, r + 1, c, node, ans);\n        dfs(board, r - 1, c, node, ans);\n        dfs(board, r, c + 1, node, ans);\n        dfs(board, r, c - 1, node, ans);\n        board[r][c] = saved;\n    }\npublic:\n    vector<string> findWords(vector<vector<char>>& board, vector<string>& words) {\n        TrieNode root;\n        for (auto& word : words) {\n            TrieNode* cur = &root;\n            for (char c : word) {\n                int i = c - 'a';\n                if (!cur->next[i]) cur->next[i] = new TrieNode();\n                cur = cur->next[i];\n            }\n            cur->word = word;\n        }\n        m = (int)board.size();\n        n = m ? (int)board[0].size() : 0;\n        vector<string> ans;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) dfs(board, r, c, &root, ans);\n        }\n        return ans;\n    }\n};",
    "timeComplexity": "O(m * n * 4^L)",
    "spaceComplexity": "O(total word characters + m * n)",
    "explanation": "Insert all words into a trie, then DFS the board while advancing through matching trie edges. The trie prunes paths that cannot form a word, and clearing a found word prevents duplicate results.",
    "hints": ["L is the maximum word length; trie pruning makes the practical cost much smaller."]
  },
  "sliding-window-maximum": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> maxSlidingWindow(vector<int>& nums, int k) {\n        deque<int> dq;\n        vector<int> ans;\n        for (int i = 0; i < (int)nums.size(); ++i) {\n            while (!dq.empty() && dq.front() <= i - k) dq.pop_front();\n            while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();\n            dq.push_back(i);\n            if (i >= k - 1) ans.push_back(nums[dq.front()]);\n        }\n        return ans;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(k)",
    "explanation": "Maintain a deque of indices whose values decrease from front to back, removing indices that leave the window. The front is always the maximum, and each index enters and leaves the deque once.",
    "exampleOutput": "[3,3,5,5,6,7]"
  },
  "subarray-sum-equals-k": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int subarraySum(vector<int>& nums, int k) {\n        unordered_map<int, int> freq;\n        freq[0] = 1;\n        int prefix = 0, ans = 0;\n        for (int x : nums) {\n            prefix += x;\n            ans += freq[prefix - k];\n            ++freq[prefix];\n        }\n        return ans;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "explanation": "For each prefix sum p, any earlier prefix sum p-k defines a subarray ending here with sum k. A frequency map counts how many such earlier prefixes exist, which works even with negative numbers.",
    "exampleOutput": "2"
  },
  "range-sum-query-immutable": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass NumArray {\n    vector<int> prefix;\npublic:\n    NumArray(vector<int>& nums) {\n        prefix.push_back(0);\n        for (int x : nums) prefix.push_back(prefix.back() + x);\n    }\n    int sumRange(int left, int right) {\n        return prefix[right + 1] - prefix[left];\n    }\n};",
    "timeComplexity": "O(n) constructor; O(1) per query",
    "spaceComplexity": "O(n)",
    "explanation": "Precompute prefix sums where prefix[i+1] is the sum of nums[0..i]. The sum over any range [left, right] is the difference of two prefix entries, so queries are constant time.",
    "exampleOutput": "1"
  },
  "range-sum-query-mutable": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass NumArray {\n    int n;\n    vector<int> bit;\n    void add(int i, int delta) {\n        for (; i <= n; i += i & -i) bit[i] += delta;\n    }\n    int prefixSum(int i) {\n        int sum = 0;\n        for (; i > 0; i -= i & -i) sum += bit[i];\n        return sum;\n    }\npublic:\n    NumArray(vector<int>& nums) {\n        n = (int)nums.size();\n        bit.assign(n + 1, 0);\n        for (int i = 0; i < n; ++i) add(i + 1, nums[i]);\n    }\n    void update(int index, int val) {\n        int old = prefixSum(index + 1) - prefixSum(index);\n        add(index + 1, val - old);\n    }\n    int sumRange(int left, int right) {\n        return prefixSum(right + 1) - prefixSum(left);\n    }\n};",
    "timeComplexity": "O(n log n) constructor; O(log n) update/query",
    "spaceComplexity": "O(n)",
    "explanation": "A Fenwick tree supports prefix sums and point updates in logarithmic time. To update an index, compute the old value as a difference of prefix sums and add only the delta to the tree.",
    "hints": ["Use 1-based indexing internally: add(index + 1, delta)."]
  },
  "sort-colors": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void sortColors(vector<int>& nums) {\n        int low = 0, mid = 0, high = (int)nums.size() - 1;\n        while (mid <= high) {\n            if (nums[mid] == 0) {\n                swap(nums[low++], nums[mid++]);\n            } else if (nums[mid] == 1) {\n                ++mid;\n            } else {\n                swap(nums[mid], nums[high--]);\n            }\n        }\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "explanation": "Use Dutch national flag partitioning with boundaries for zeros, ones, and twos. Swapping a zero forward and a two backward keeps all three regions correct in one pass.",
    "exampleOutput": "[0,0,1,1,2,2]"
  },
  "find-the-index-of-the-first-occurrence-in-a-string": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int strStr(string haystack, string needle) {\n        int n = (int)haystack.size(), m = (int)needle.size();\n        if (m == 0) return 0;\n        vector<int> lps(m, 0);\n        for (int i = 1, len = 0; i < m;) {\n            if (needle[i] == needle[len]) {\n                lps[i++] = ++len;\n            } else if (len > 0) {\n                len = lps[len - 1];\n            } else {\n                lps[i++] = 0;\n            }\n        }\n        for (int i = 0, j = 0; i < n;) {\n            if (haystack[i] == needle[j]) {\n                ++i;\n                ++j;\n                if (j == m) return i - j;\n            } else if (j > 0) {\n                j = lps[j - 1];\n            } else {\n                ++i;\n            }\n        }\n        return -1;\n    }\n};",
    "timeComplexity": "O(n + m)",
    "spaceComplexity": "O(m)",
    "explanation": "Build the KMP longest-proper-prefix-suffix table for the needle, then scan the haystack while falling back through that table on mismatches. Neither pointer ever moves backward in the haystack, giving linear time.",
    "exampleOutput": "0"
  },
  "repeated-string-match": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int repeatedStringMatch(string a, string b) {\n        int q = (int)(b.size() + a.size() - 1) / (int)a.size();\n        string repeated;\n        for (int i = 0; i < q + 2; ++i) repeated += a;\n        if (repeated.find(b) != string::npos) return q;\n        repeated += a;\n        return repeated.find(b) != string::npos ? q + 1 : -1;\n    }\n};",
    "timeComplexity": "O(|a| + |b|)",
    "spaceComplexity": "O(|a| + |b|)",
    "explanation": "Repeat a enough times that its length is at least |b| + |a|, which covers any wraparound of b across a boundary. Check that string and one more repetition; if neither contains b, no count works.",
    "exampleOutput": "3"
  },
  "find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int findTheCity(int n, vector<vector<int>>& edges, int distanceThreshold) {\n        const int INF = 1e8;\n        vector<vector<int>> dist(n, vector<int>(n, INF));\n        for (int i = 0; i < n; ++i) dist[i][i] = 0;\n        for (auto& e : edges) {\n            dist[e[0]][e[1]] = dist[e[1]][e[0]] = min(dist[e[0]][e[1]], e[2]);\n        }\n        for (int k = 0; k < n; ++k) {\n            for (int i = 0; i < n; ++i) {\n                for (int j = 0; j < n; ++j) {\n                    dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);\n                }\n            }\n        }\n        int bestCity = -1, bestCount = n + 1;\n        for (int i = 0; i < n; ++i) {\n            int count = 0;\n            for (int j = 0; j < n; ++j) {\n                if (i != j && dist[i][j] <= distanceThreshold) ++count;\n            }\n            if (count <= bestCount) {\n                bestCount = count;\n                bestCity = i;\n            }\n        }\n        return bestCity;\n    }\n};",
    "timeComplexity": "O(n^3)",
    "spaceComplexity": "O(n^2)",
    "explanation": "Compute all-pairs shortest paths with Floyd-Warshall, then count for each city how many other cities are within the threshold. Scanning city indices upward and using <= keeps the largest index among ties.",
    "exampleOutput": "3"
  },
  "palindrome-partitioning": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\n    bool isPalindrome(const string& s, int l, int r) {\n        while (l < r) {\n            if (s[l++] != s[r--]) return false;\n        }\n        return true;\n    }\npublic:\n    vector<vector<string>> partition(string s) {\n        vector<vector<string>> ans;\n        vector<string> path;\n        function<void(int)> dfs = [&](int start) {\n            if (start == (int)s.size()) {\n                ans.push_back(path);\n                return;\n            }\n            for (int end = start; end < (int)s.size(); ++end) {\n                if (!isPalindrome(s, start, end)) continue;\n                path.push_back(s.substr(start, end - start + 1));\n                dfs(end + 1);\n                path.pop_back();\n            }\n        };\n        dfs(0);\n        return ans;\n    }\n};",
    "timeComplexity": "O(n * 2^n)",
    "spaceComplexity": "O(n) extra",
    "explanation": "DFS over all cut positions and accept a cut only when the prefix from start to end is a palindrome. Recording a partition at the string end enumerates every valid palindrome segmentation.",
    "hints": ["There are 2^(n-1) possible cut patterns, so recursion depth is at most n."]
  },
  "letter-combinations-of-a-phone-number": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<string> letterCombinations(string digits) {\n        if (digits.empty()) return {};\n        vector<string> letters = {\n            string(), string(), string({'a', 'b', 'c'}), string({'d', 'e', 'f'}),\n            string({'g', 'h', 'i'}), string({'j', 'k', 'l'}), string({'m', 'n', 'o'}),\n            string({'p', 'q', 'r', 's'}), string({'t', 'u', 'v'}), string({'w', 'x', 'y', 'z'})\n        };\n        vector<string> ans;\n        string path;\n        function<void(int)> dfs = [&](int idx) {\n            if (idx == (int)digits.size()) {\n                ans.push_back(path);\n                return;\n            }\n            for (char c : letters[digits[idx] - '0']) {\n                path.push_back(c);\n                dfs(idx + 1);\n                path.pop_back();\n            }\n        };\n        dfs(0);\n        return ans;\n    }\n};",
    "timeComplexity": "O(4^n * n)",
    "spaceComplexity": "O(n)",
    "explanation": "Map each digit to its letter group and backtrack over the product of those groups. Each complete path of length n is one possible letter combination.",
    "exampleOutput": "9 combinations"
  },
  "combination-sum-ii": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> combinationSum2(vector<int>& candidates, int target) {\n        sort(candidates.begin(), candidates.end());\n        vector<vector<int>> ans;\n        vector<int> path;\n        function<void(int, int)> dfs = [&](int start, int remaining) {\n            if (remaining == 0) {\n                ans.push_back(path);\n                return;\n            }\n            for (int i = start; i < (int)candidates.size() && candidates[i] <= remaining; ++i) {\n                if (i > start && candidates[i] == candidates[i - 1]) continue;\n                path.push_back(candidates[i]);\n                dfs(i + 1, remaining - candidates[i]);\n                path.pop_back();\n            }\n        };\n        dfs(0, target);\n        return ans;\n    }\n};",
    "timeComplexity": "O(n * 2^n)",
    "spaceComplexity": "O(n)",
    "explanation": "Sort candidates, then DFS to each value at most once while skipping duplicate values at the same recursion level. Advancing the start index prevents reuse and the duplicate skip prevents identical combinations.",
    "exampleOutput": "[[1,2,5],[1,7],[2,6]]"
  },
  "permutations-ii": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> permuteUnique(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        vector<vector<int>> ans;\n        vector<int> path;\n        vector<char> used(nums.size(), false);\n        function<void()> dfs = [&]() {\n            if ((int)path.size() == (int)nums.size()) {\n                ans.push_back(path);\n                return;\n            }\n            for (int i = 0; i < (int)nums.size(); ++i) {\n                if (used[i]) continue;\n                if (i > 0 && nums[i] == nums[i - 1] && !used[i - 1]) continue;\n                used[i] = true;\n                path.push_back(nums[i]);\n                dfs();\n                path.pop_back();\n                used[i] = false;\n            }\n        };\n        dfs();\n        return ans;\n    }\n};",
    "timeComplexity": "O(n * n!)",
    "spaceComplexity": "O(n)",
    "explanation": "After sorting, duplicates are adjacent; skip a duplicate at the current level unless its earlier copy is already used in the path. This preserves one canonical ordering for each distinct permutation.",
    "exampleOutput": "[[1,1,2],[1,2,1],[2,1,1]]"
  },
  "subsets-ii": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> subsetsWithDup(vector<int>& nums) {\n        sort(nums.begin(), nums.end());\n        vector<vector<int>> ans;\n        vector<int> path;\n        function<void(int)> dfs = [&](int start) {\n            ans.push_back(path);\n            for (int i = start; i < (int)nums.size(); ++i) {\n                if (i > start && nums[i] == nums[i - 1]) continue;\n                path.push_back(nums[i]);\n                dfs(i + 1);\n                path.pop_back();\n            }\n        };\n        dfs(0);\n        return ans;\n    }\n};",
    "timeComplexity": "O(n * 2^n)",
    "spaceComplexity": "O(n) extra",
    "explanation": "Sort first so equal values are adjacent, then skip duplicates at the same DFS level. Each subset is generated once using a canonical choice among equal elements.",
    "exampleOutput": "[[],[1],[1,2],[1,2,2],[2],[2,2]]"
  },
  "graph-valid-tree": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass DSU {\n    vector<int> parent, rankv;\npublic:\n    DSU(int n) : parent(n), rankv(n, 0) {\n        iota(parent.begin(), parent.end(), 0);\n    }\n    int find(int x) {\n        return parent[x] == x ? x : parent[x] = find(parent[x]);\n    }\n    bool unite(int a, int b) {\n        a = find(a);\n        b = find(b);\n        if (a == b) return false;\n        if (rankv[a] < rankv[b]) swap(a, b);\n        parent[b] = a;\n        if (rankv[a] == rankv[b]) ++rankv[a];\n        return true;\n    }\n};\n\nclass Solution {\npublic:\n    bool validTree(int n, vector<vector<int>>& edges) {\n        if ((int)edges.size() != n - 1) return false;\n        DSU dsu(n);\n        for (auto& e : edges) {\n            if (!dsu.unite(e[0], e[1])) return false;\n        }\n        return true;\n    }\n};",
    "timeComplexity": "O(n alpha(n))",
    "spaceComplexity": "O(n)",
    "explanation": "A tree on n nodes must have exactly n-1 edges and be connected. Union all edges with DSU; rejecting any edge that forms a cycle then guarantees connectedness because the edge count is exactly n-1.",
    "exampleOutput": "true"
  },
  "rotting-oranges-ii": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<vector<int>> pacificAtlantic(vector<vector<int>>& heights) {\n        int m = (int)heights.size();\n        int n = m ? (int)heights[0].size() : 0;\n        vector<vector<int>> pacific(m, vector<int>(n, 0));\n        vector<vector<int>> atlantic(m, vector<int>(n, 0));\n        vector<pair<int, int>> pacStarts, atlStarts;\n        for (int i = 0; i < m; ++i) {\n            pacStarts.push_back({i, 0});\n            atlStarts.push_back({i, n - 1});\n        }\n        for (int j = 0; j < n; ++j) {\n            pacStarts.push_back({0, j});\n            atlStarts.push_back({m - 1, j});\n        }\n        auto bfs = [&](const vector<pair<int, int>>& starts, vector<vector<int>>& seen) {\n            queue<pair<int, int>> q;\n            for (auto [r, c] : starts) {\n                seen[r][c] = 1;\n                q.push({r, c});\n            }\n            int dr[4] = {1, -1, 0, 0};\n            int dc[4] = {0, 0, 1, -1};\n            while (!q.empty()) {\n                auto [r, c] = q.front();\n                q.pop();\n                for (int d = 0; d < 4; ++d) {\n                    int nr = r + dr[d], nc = c + dc[d];\n                    if (nr < 0 || nr >= m || nc < 0 || nc >= n || seen[nr][nc]) continue;\n                    if (heights[nr][nc] < heights[r][c]) continue;\n                    seen[nr][nc] = 1;\n                    q.push({nr, nc});\n                }\n            }\n        };\n        bfs(pacStarts, pacific);\n        bfs(atlStarts, atlantic);\n        vector<vector<int>> ans;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (pacific[r][c] && atlantic[r][c]) ans.push_back({r, c});\n            }\n        }\n        return ans;\n    }\n};",
    "timeComplexity": "O(m * n)",
    "spaceComplexity": "O(m * n)",
    "explanation": "Run reverse-flow BFS from each ocean's border cells, moving only to cells with height at least the current cell. Cells reached by both searches can drain to both oceans, so their intersection is the answer.",
    "hints": ["Search inward from the borders rather than downhill from every cell."]
  },
  "alien-dictionary": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string alienOrder(vector<string>& words) {\n        vector<int> indeg(26, -1);\n        bool adj[26][26] = {};\n        for (auto& word : words) {\n            for (char c : word) indeg[c - 'a'] = 0;\n        }\n        int present = 0;\n        for (int x : indeg) {\n            if (x == 0) ++present;\n        }\n        for (int i = 0; i + 1 < (int)words.size(); ++i) {\n            const string& a = words[i];\n            const string& b = words[i + 1];\n            int j = 0, limit = min(a.size(), b.size());\n            while (j < limit && a[j] == b[j]) ++j;\n            if (j == limit) {\n                if (a.size() > b.size()) return string();\n                continue;\n            }\n            int u = a[j] - 'a', v = b[j] - 'a';\n            if (!adj[u][v]) {\n                adj[u][v] = true;\n                ++indeg[v];\n            }\n        }\n        queue<int> q;\n        for (int i = 0; i < 26; ++i) {\n            if (indeg[i] == 0) q.push(i);\n        }\n        string order;\n        while (!q.empty()) {\n            int u = q.front();\n            q.pop();\n            order.push_back(char('a' + u));\n            for (int v = 0; v < 26; ++v) {\n                if (adj[u][v] && --indeg[v] == 0) q.push(v);\n            }\n        }\n        return (int)order.size() == present ? order : string();\n    }\n};",
    "timeComplexity": "O(totalCharacters + 26^2)",
    "spaceComplexity": "O(26^2)",
    "explanation": "Derive ordering edges from the first differing character of each adjacent word pair and reject invalid prefixes. Kahn's topological sort then yields an alien order, and a short result indicates a cycle.",
    "exampleOutput": "wertf"
  },
  "implement-queue-using-stacks": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass MyQueue {\n    stack<int> input, output;\n    void transfer() {\n        if (!output.empty()) return;\n        while (!input.empty()) {\n            output.push(input.top());\n            input.pop();\n        }\n    }\npublic:\n    MyQueue() {}\n    void push(int x) {\n        input.push(x);\n    }\n    int pop() {\n        transfer();\n        int value = output.top();\n        output.pop();\n        return value;\n    }\n    int peek() {\n        transfer();\n        return output.top();\n    }\n    bool empty() {\n        return input.empty() && output.empty();\n    }\n};",
    "timeComplexity": "O(1) amortized per operation",
    "spaceComplexity": "O(n)",
    "explanation": "New elements go into an input stack; when the output stack is empty, move everything from input to output to reverse their order. Each element is moved once between stacks, giving amortized constant-time operations.",
    "exampleOutput": "1"
  },
  "number-of-recent-calls": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass RecentCounter {\n    queue<int> calls;\npublic:\n    RecentCounter() {}\n    int ping(int t) {\n        calls.push(t);\n        while (!calls.empty() && calls.front() < t - 3000) calls.pop();\n        return (int)calls.size();\n    }\n};",
    "timeComplexity": "O(1) amortized per ping",
    "spaceComplexity": "O(n) within the 3000 ms window",
    "explanation": "Timestamps arrive in nondecreasing order, so keep them in a queue and drop times older than t-3000 from the front. The queue size after pruning is the number of pings in the required window.",
    "exampleOutput": "4"
  },
  "car-fleet": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int carFleet(int target, vector<int>& position, vector<int>& speed) {\n        int n = (int)position.size();\n        vector<pair<int, int>> cars;\n        for (int i = 0; i < n; ++i) cars.push_back({position[i], speed[i]});\n        sort(cars.rbegin(), cars.rend());\n        double lastArrival = 0.0;\n        int fleets = 0;\n        for (auto [pos, spd] : cars) {\n            double arrival = (double)(target - pos) / spd;\n            if (arrival > lastArrival) {\n                ++fleets;\n                lastArrival = arrival;\n            }\n        }\n        return fleets;\n    }\n};",
    "timeComplexity": "O(n log n)",
    "spaceComplexity": "O(n)",
    "explanation": "Process cars from the one closest to the target backward by position and compute each arrival time. A car whose arrival time is no later than the fleet ahead merges into that fleet; a slower arrival creates a new fleet.",
    "exampleOutput": "3"
  },
  "asteroid-collision": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> asteroidCollision(vector<int>& asteroids) {\n        vector<int> stack;\n        for (int a : asteroids) {\n            if (a > 0 || stack.empty() || stack.back() < 0) {\n                stack.push_back(a);\n                continue;\n            }\n            while (!stack.empty() && stack.back() > 0 && stack.back() < -a) stack.pop_back();\n            if (stack.empty() || stack.back() < 0) {\n                stack.push_back(a);\n            } else if (stack.back() == -a) {\n                stack.pop_back();\n            }\n        }\n        return stack;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "explanation": "A stack holds surviving right-moving asteroids and any left-moving asteroid that cannot be destroyed. A collision happens only when the stack top moves right and the current asteroid moves left; compare sizes to decide which survives.",
    "exampleOutput": "[5,10]"
  },
  "decode-string": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string decodeString(string s) {\n        vector<string> strings(1);\n        vector<int> counts;\n        int number = 0;\n        for (char c : s) {\n            if (isdigit((unsigned char)c)) {\n                number = number * 10 + (c - '0');\n            } else if (c == '[') {\n                counts.push_back(number);\n                number = 0;\n                strings.push_back(string());\n            } else if (c == ']') {\n                string inner = strings.back();\n                strings.pop_back();\n                int repeat = counts.back();\n                counts.pop_back();\n                while (repeat--) strings.back() += inner;\n            } else {\n                strings.back() += c;\n            }\n        }\n        return strings[0];\n    }\n};",
    "timeComplexity": "O(decodedLength)",
    "spaceComplexity": "O(decodedLength)",
    "explanation": "Keep a stack of partial strings and repeat counts; an opening bracket starts a new scope and a closing bracket appends the inner string the recorded number of times. At the end the bottom stack entry is the fully decoded string.",
    "exampleOutput": "accaccacc"
  },
  "binary-tree-right-side-view": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct TreeNode {\n    int val;\n    TreeNode *left, *right;\n    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n};\n\nclass Solution {\npublic:\n    vector<int> rightSideView(TreeNode* root) {\n        vector<int> ans;\n        if (!root) return ans;\n        queue<TreeNode*> q;\n        q.push(root);\n        while (!q.empty()) {\n            int size = (int)q.size();\n            for (int i = 0; i < size; ++i) {\n                TreeNode* node = q.front();\n                q.pop();\n                if (i == size - 1) ans.push_back(node->val);\n                if (node->left) q.push(node->left);\n                if (node->right) q.push(node->right);\n            }\n        }\n        return ans;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "explanation": "BFS level by level and record the last node popped from each level. Since children are enqueued left before right, that last node is the one visible from the right side.",
    "exampleOutput": "[1,3,4]"
  },
  "serialize-and-deserialize-binary-tree": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct TreeNode {\n    int val;\n    TreeNode *left, *right;\n    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n};\n\nclass Codec {\npublic:\n    string serialize(TreeNode* root) {\n        if (!root) return string(1, '#');\n        queue<TreeNode*> q;\n        q.push(root);\n        string out;\n        while (!q.empty()) {\n            TreeNode* node = q.front();\n            q.pop();\n            if (!node) {\n                out += '#,';\n                continue;\n            }\n            out += to_string(node->val) + ',';\n            q.push(node->left);\n            q.push(node->right);\n        }\n        while (!out.empty() && out.back() == ',') out.pop_back();\n        return out;\n    }\n    TreeNode* deserialize(string data) {\n        if (data.empty() || data[0] == '#') return nullptr;\n        vector<string> tokens;\n        stringstream ss(data);\n        string token;\n        while (getline(ss, token, ',')) tokens.push_back(token);\n        TreeNode* root = new TreeNode(stoi(tokens[0]));\n        queue<TreeNode*> q;\n        q.push(root);\n        int i = 1;\n        while (!q.empty() && i < (int)tokens.size()) {\n            TreeNode* node = q.front();\n            q.pop();\n            if (i < (int)tokens.size() && tokens[i][0] != '#') {\n                node->left = new TreeNode(stoi(tokens[i]));\n                q.push(node->left);\n            }\n            ++i;\n            if (i < (int)tokens.size() && tokens[i][0] != '#') {\n                node->right = new TreeNode(stoi(tokens[i]));\n                q.push(node->right);\n            }\n            ++i;\n        }\n        return root;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(n)",
    "explanation": "Serialize with level-order traversal, emitting a marker for null children so the shape can be reconstructed. Deserialization reads tokens in the same order and attaches children to queued nodes, skipping null markers.",
    "hints": ["The serialized format here is comma-separated level order with # for null."]
  },
  "path-sum": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct TreeNode {\n    int val;\n    TreeNode *left, *right;\n    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n};\n\nclass Solution {\npublic:\n    bool hasPathSum(TreeNode* root, int targetSum) {\n        if (!root) return false;\n        if (!root->left && !root->right) return targetSum == root->val;\n        int remaining = targetSum - root->val;\n        return hasPathSum(root->left, remaining) || hasPathSum(root->right, remaining);\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(h) recursion",
    "explanation": "Subtract each node's value from the remaining sum while descending. At a leaf, the path is valid exactly when the remaining sum equals that leaf's value.",
    "exampleOutput": "true"
  },
  "lowest-common-ancestor-of-a-binary-tree": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nstruct TreeNode {\n    int val;\n    TreeNode *left, *right;\n    TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}\n};\n\nclass Solution {\npublic:\n    TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {\n        if (!root || root == p || root == q) return root;\n        TreeNode* left = lowestCommonAncestor(root->left, p, q);\n        TreeNode* right = lowestCommonAncestor(root->right, p, q);\n        if (left && right) return root;\n        return left ? left : right;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(h) recursion",
    "explanation": "Recursively search both subtrees for the two target nodes and propagate the first found match upward. The deepest node whose left and right searches both succeed is the lowest common ancestor.",
    "exampleOutput": "3"
  },
  "find-median-from-data-stream": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass MedianFinder {\n    priority_queue<int> lower;\n    priority_queue<int, vector<int>, greater<int>> upper;\npublic:\n    MedianFinder() {}\n    void addNum(int num) {\n        if (lower.empty() || num <= lower.top()) lower.push(num);\n        else upper.push(num);\n        if (lower.size() > upper.size() + 1) {\n            upper.push(lower.top());\n            lower.pop();\n        } else if (upper.size() > lower.size()) {\n            lower.push(upper.top());\n            upper.pop();\n        }\n    }\n    double findMedian() {\n        if (lower.size() > upper.size()) return lower.top();\n        return ((double)lower.top() + upper.top()) / 2.0;\n    }\n};",
    "timeComplexity": "O(log n) add; O(1) median",
    "spaceComplexity": "O(n)",
    "explanation": "A max-heap holds the lower half of the stream and a min-heap holds the upper half, with sizes differing by at most one. Insertion rebalances the heaps, so the median is a heap top or the average of both tops.",
    "exampleOutput": "1.5"
  },
  "surrounded-regions": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void solve(vector<vector<char>>& board) {\n        if (board.empty()) return;\n        int m = (int)board.size();\n        int n = (int)board[0].size();\n        queue<pair<int, int>> q;\n        auto pushBorder = [&](int r, int c) {\n            if (board[r][c] == 'O') {\n                board[r][c] = 'S';\n                q.push({r, c});\n            }\n        };\n        for (int i = 0; i < m; ++i) {\n            pushBorder(i, 0);\n            pushBorder(i, n - 1);\n        }\n        for (int j = 0; j < n; ++j) {\n            pushBorder(0, j);\n            pushBorder(m - 1, j);\n        }\n        int dr[4] = {1, -1, 0, 0};\n        int dc[4] = {0, 0, 1, -1};\n        while (!q.empty()) {\n            auto [r, c] = q.front();\n            q.pop();\n            for (int d = 0; d < 4; ++d) {\n                int nr = r + dr[d], nc = c + dc[d];\n                if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] == 'O') {\n                    board[nr][nc] = 'S';\n                    q.push({nr, nc});\n                }\n            }\n        }\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (board[r][c] == 'S') board[r][c] = 'O';\n                else if (board[r][c] == 'O') board[r][c] = 'X';\n            }\n        }\n    }\n};",
    "timeComplexity": "O(m * n)",
    "spaceComplexity": "O(m * n) queue worst case",
    "explanation": "BFS from every border O marks all regions connected to the edge as safe. After that, remaining O cells cannot escape and are captured, while safe cells are restored."
  },
  "walls-and-gates": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void wallsAndGates(vector<vector<int>>& rooms) {\n        if (rooms.empty()) return;\n        int m = (int)rooms.size();\n        int n = (int)rooms[0].size();\n        queue<pair<int, int>> q;\n        for (int r = 0; r < m; ++r) {\n            for (int c = 0; c < n; ++c) {\n                if (rooms[r][c] == 0) q.push({r, c});\n            }\n        }\n        int dr[4] = {1, -1, 0, 0};\n        int dc[4] = {0, 0, 1, -1};\n        while (!q.empty()) {\n            auto [r, c] = q.front();\n            q.pop();\n            for (int d = 0; d < 4; ++d) {\n                int nr = r + dr[d], nc = c + dc[d];\n                if (nr >= 0 && nr < m && nc >= 0 && nc < n && rooms[nr][nc] == INT_MAX) {\n                    rooms[nr][nc] = rooms[r][c] + 1;\n                    q.push({nr, nc});\n                }\n            }\n        }\n    }\n};",
    "timeComplexity": "O(m * n)",
    "spaceComplexity": "O(m * n) queue worst case",
    "explanation": "Start multi-source BFS from every gate at distance zero. The first time an empty room is reached, its BFS layer is the shortest distance to any gate, so assign that distance immediately.",
    "hints": ["Use INT_MAX as the empty-room sentinel and skip walls with value -1."]
  },
  "word-ladder": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    int ladderLength(string beginWord, string endWord, vector<string>& wordList) {\n        unordered_set<string> dict(wordList.begin(), wordList.end());\n        if (!dict.count(endWord)) return 0;\n        int L = (int)beginWord.size();\n        unordered_map<string, vector<int>> patterns;\n        vector<string> words = wordList;\n        if (!dict.count(beginWord)) {\n            words.push_back(beginWord);\n            dict.insert(beginWord);\n        }\n        for (int i = 0; i < (int)words.size(); ++i) {\n            for (int j = 0; j < L; ++j) {\n                string pattern = words[i];\n                pattern[j] = '*';\n                patterns[pattern].push_back(i);\n            }\n        }\n        vector<char> visited(words.size(), false);\n        int beginIndex = -1;\n        for (int i = 0; i < (int)words.size(); ++i) {\n            if (words[i] == beginWord) beginIndex = i;\n        }\n        queue<pair<int, int>> q;\n        q.push({beginIndex, 1});\n        visited[beginIndex] = true;\n        while (!q.empty()) {\n            auto [idx, steps] = q.front();\n            q.pop();\n            if (words[idx] == endWord) return steps;\n            for (int j = 0; j < L; ++j) {\n                string pattern = words[idx];\n                pattern[j] = '*';\n                for (int next : patterns[pattern]) {\n                    if (visited[next]) continue;\n                    visited[next] = true;\n                    q.push({next, steps + 1});\n                }\n            }\n        }\n        return 0;\n    }\n};",
    "timeComplexity": "O(N * L^2)",
    "spaceComplexity": "O(N * L)",
    "explanation": "Group words by wildcard patterns with one character replaced by a star, then BFS from beginWord over words sharing a pattern. BFS layers correspond to transformations, so reaching endWord gives the shortest sequence length.",
    "exampleOutput": "5"
  },
  "spiral-matrix": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    vector<int> spiralOrder(vector<vector<int>>& matrix) {\n        vector<int> ans;\n        if (matrix.empty()) return ans;\n        int top = 0, bottom = (int)matrix.size() - 1;\n        int left = 0, right = (int)matrix[0].size() - 1;\n        while (top <= bottom && left <= right) {\n            for (int c = left; c <= right; ++c) ans.push_back(matrix[top][c]);\n            ++top;\n            for (int r = top; r <= bottom; ++r) ans.push_back(matrix[r][right]);\n            --right;\n            if (top <= bottom) {\n                for (int c = right; c >= left; --c) ans.push_back(matrix[bottom][c]);\n                --bottom;\n            }\n            if (left <= right) {\n                for (int r = bottom; r >= top; --r) ans.push_back(matrix[r][left]);\n                ++left;\n            }\n        }\n        return ans;\n    }\n};",
    "timeComplexity": "O(m * n)",
    "spaceComplexity": "O(m * n) output",
    "explanation": "Walk the four boundaries of the remaining rectangle in cyclic order, shrinking a boundary after each side. The extra guards prevent revisiting a row or column when the remaining rectangle is a single line.",
    "exampleOutput": "[1,2,3,6,9,8,7,4,5]"
  },
  "rotate-image": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void rotate(vector<vector<int>>& matrix) {\n        int n = (int)matrix.size();\n        for (int i = 0; i < n; ++i) {\n            for (int j = i + 1; j < n; ++j) swap(matrix[i][j], matrix[j][i]);\n        }\n        for (int i = 0; i < n; ++i) reverse(matrix[i].begin(), matrix[i].end());\n    }\n};",
    "timeComplexity": "O(n^2)",
    "spaceComplexity": "O(1)",
    "explanation": "Transposing the matrix swaps coordinates (i,j) and (j,i), then reversing every row completes the 90-degree clockwise rotation. Both passes are in place, so no auxiliary matrix is needed.",
    "exampleOutput": "[[7,4,1],[8,5,2],[9,6,3]]"
  },
  "set-matrix-zeroes": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    void setZeroes(vector<vector<int>>& matrix) {\n        if (matrix.empty()) return;\n        int m = (int)matrix.size();\n        int n = (int)matrix[0].size();\n        bool firstRow = false, firstCol = false;\n        for (int i = 0; i < m; ++i) {\n            for (int j = 0; j < n; ++j) {\n                if (matrix[i][j] != 0) continue;\n                if (i == 0) firstRow = true;\n                if (j == 0) firstCol = true;\n                matrix[i][0] = 0;\n                matrix[0][j] = 0;\n            }\n        }\n        for (int i = 1; i < m; ++i) {\n            if (matrix[i][0] == 0) {\n                for (int j = 1; j < n; ++j) matrix[i][j] = 0;\n            }\n        }\n        for (int j = 1; j < n; ++j) {\n            if (matrix[0][j] == 0) {\n                for (int i = 1; i < m; ++i) matrix[i][j] = 0;\n            }\n        }\n        if (firstRow) {\n            for (int j = 0; j < n; ++j) matrix[0][j] = 0;\n        }\n        if (firstCol) {\n            for (int i = 0; i < m; ++i) matrix[i][0] = 0;\n        }\n    }\n};",
    "timeComplexity": "O(m * n)",
    "spaceComplexity": "O(1)",
    "explanation": "Use the first row and first column as markers for which rows and columns contain zeros, with two booleans remembering whether those marker lines themselves need zeroing. A second pass applies the markers and then fixes the border.",
    "exampleOutput": "[[1,0,1],[0,0,0],[1,0,1]]"
  },
  "longest-common-prefix": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\npublic:\n    string longestCommonPrefix(vector<string>& strs) {\n        if (strs.empty()) return string();\n        for (int col = 0; col < (int)strs[0].size(); ++col) {\n            char c = strs[0][col];\n            for (int i = 1; i < (int)strs.size(); ++i) {\n                if (col >= (int)strs[i].size() || strs[i][col] != c) {\n                    return strs[0].substr(0, col);\n                }\n            }\n        }\n        return strs[0];\n    }\n};",
    "timeComplexity": "O(n * m)",
    "spaceComplexity": "O(1) extra",
    "explanation": "Scan character columns across all strings until a mismatch or a shorter string ends. The characters before that point form the longest prefix common to every string.",
    "exampleOutput": "fl"
  },
  "valid-palindrome-ii": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass Solution {\n    bool palindromeRange(const string& s, int l, int r) {\n        while (l < r) {\n            if (s[l++] != s[r--]) return false;\n        }\n        return true;\n    }\npublic:\n    bool validPalindrome(string s) {\n        int l = 0, r = (int)s.size() - 1;\n        while (l < r) {\n            if (s[l] != s[r]) {\n                return palindromeRange(s, l + 1, r) || palindromeRange(s, l, r - 1);\n            }\n            ++l;\n            --r;\n        }\n        return true;\n    }\n};",
    "timeComplexity": "O(n)",
    "spaceComplexity": "O(1)",
    "explanation": "Use two pointers and stop at the first mismatch. With at most one deletion allowed, the string is valid only if skipping either the left or the right mismatching character yields a palindrome.",
    "exampleOutput": "true"
  },
  "implement-stack-using-queues": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass MyStack {\n    queue<int> q;\npublic:\n    MyStack() {}\n    void push(int x) {\n        q.push(x);\n        int rotations = (int)q.size() - 1;\n        while (rotations--) {\n            q.push(q.front());\n            q.pop();\n        }\n    }\n    int pop() {\n        int value = q.front();\n        q.pop();\n        return value;\n    }\n    int top() {\n        return q.front();\n    }\n    bool empty() {\n        return q.empty();\n    }\n};",
    "timeComplexity": "O(n) push; O(1) pop/top/empty",
    "spaceComplexity": "O(n)",
    "explanation": "After pushing, rotate the queue so the newest element moves to the front. The front then acts as the stack top, making pop and top constant time while push pays the rotation cost.",
    "hints": ["The LeetCode class name is MyStack, not Solution."]
  },
  "design-hashset": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass MyHashSet {\n    static const int BUCKETS = 769;\n    vector<vector<int>> buckets;\n    int bucketIndex(int key) {\n        return key % BUCKETS;\n    }\npublic:\n    MyHashSet() : buckets(BUCKETS) {}\n    void add(int key) {\n        auto& chain = buckets[bucketIndex(key)];\n        if (find(chain.begin(), chain.end(), key) == chain.end()) chain.push_back(key);\n    }\n    void remove(int key) {\n        auto& chain = buckets[bucketIndex(key)];\n        auto it = find(chain.begin(), chain.end(), key);\n        if (it != chain.end()) chain.erase(it);\n    }\n    bool contains(int key) {\n        auto& chain = buckets[bucketIndex(key)];\n        return find(chain.begin(), chain.end(), key) != chain.end();\n    }\n};",
    "timeComplexity": "O(1) average; O(n) worst per operation",
    "spaceComplexity": "O(n + BUCKETS)",
    "explanation": "Use separate chaining with a fixed number of buckets and a simple modulo hash. Each operation scans only the key's bucket, giving constant expected time with a well-distributed key space.",
    "exampleOutput": "true"
  },
  "design-hashmap": {
    "cppSolution": "#include <bits/stdc++.h>\nusing namespace std;\n\nclass MyHashMap {\n    static const int BUCKETS = 769;\n    vector<vector<pair<int, int>>> buckets;\n    int bucketIndex(int key) {\n        return key % BUCKETS;\n    }\npublic:\n    MyHashMap() : buckets(BUCKETS) {}\n    void put(int key, int value) {\n        auto& chain = buckets[bucketIndex(key)];\n        for (auto& entry : chain) {\n            if (entry.first == key) {\n                entry.second = value;\n                return;\n            }\n        }\n        chain.push_back({key, value});\n    }\n    int get(int key) {\n        auto& chain = buckets[bucketIndex(key)];\n        for (auto& entry : chain) {\n            if (entry.first == key) return entry.second;\n        }\n        return -1;\n    }\n    void remove(int key) {\n        auto& chain = buckets[bucketIndex(key)];\n        for (auto it = chain.begin(); it != chain.end(); ++it) {\n            if (it->first == key) {\n                chain.erase(it);\n                return;\n            }\n        }\n    }\n};",
    "timeComplexity": "O(1) average; O(n) worst per operation",
    "spaceComplexity": "O(n + BUCKETS)",
    "explanation": "Store key-value pairs in separately chained buckets selected by a modulo hash. put updates an existing key or appends a new pair, get returns -1 for a missing key, and remove erases the matching pair.",
    "hints": ["The LeetCode class name is MyHashMap, not Solution."]
  },
};
