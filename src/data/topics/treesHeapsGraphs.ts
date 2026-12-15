import type { Topic } from "../../types";

export const treesHeapsGraphsTopics: Topic[] = [
  {id:"binary-trees",slug:"binary-trees",title:"Binary Trees",stageId:"trees",order:1,summary:"A binary tree is a hierarchy where each node has up to two children.",whyItMatters:"Trees model hierarchical data and are the base for BSTs, heaps, and many interview problems.",realWorld:["File systems.","HTML DOM.","Expression trees."],prerequisites:["recursion","linked-lists"],sections:[{heading:"Structure",body:"A node has a value, left child, and right child. The top node is the root; nodes with no children are leaves. Height affects performance."},{heading:"Key terms",body:"Root, leaf, parent, child, subtree, height, depth, balanced vs skewed."}],pseudocode:`struct Node { val, left, right }`,cppCode:`#include <iostream>
using namespace std;
struct Node{int val; Node* left; Node* right; Node(int v):val(v),left(nullptr),right(nullptr){}};
// Count nodes. Time: O(n) Space: O(h)
int countNodes(Node* root){ if(!root) return 0; return 1 + countNodes(root->left) + countNodes(root->right); }
int main(){ Node* root=new Node(1); root->left=new Node(2); root->right=new Node(3); root->left->left=new Node(4);
  cout<<countNodes(root)<<endl; // 4
  return 0; }`,timeComplexity:"Traversal O(n).",spaceComplexity:"O(h) recursion stack (h=height).",commonMistakes:["Forgetting null checks.","Confusing height and depth."],interviewTips:["State whether the tree is balanced; that changes O(h) to O(log n)."],relatedTopicSlugs:["tree-traversals","binary-search-trees"],problemIds:["maximum-depth-of-binary-tree","invert-binary-tree"],visualizerSlug:"binary-tree"},
  {id:"binary-search-trees",slug:"binary-search-trees",title:"Binary Search Trees",stageId:"trees",order:2,summary:"A BST keeps left values smaller and right values larger, enabling fast ordered operations.",whyItMatters:"BSTs support search/insert/delete in O(log n) on average and maintain sorted order.",realWorld:["Ordered indexes.","Autocomplete/ranking structures (variants)."],prerequisites:["binary-trees"],sections:[{heading:"BST property",body:"For every node: all values in left subtree < node value < all values in right subtree (by convention). Inorder traversal gives sorted order."}],pseudocode:`if target < node.val: go left\nelse if target > node.val: go right\nelse found`,cppCode:`#include <iostream>
using namespace std;
struct Node{int val; Node* left; Node* right; Node(int v):val(v),left(nullptr),right(nullptr){}};
Node* insert(Node* root,int v){ if(!root) return new Node(v); if(v<root->val) root->left=insert(root->left,v); else if(v>root->val) root->right=insert(root->right,v); return root; }
bool contains(Node* root,int v){ if(!root) return false; if(v==root->val) return true; return v<root->val?contains(root->left,v):contains(root->right,v); }
int main(){ Node* root=nullptr; for(int v:{5,3,7,2,4}) root=insert(root,v); cout<<boolalpha<<contains(root,4)<<" "<<contains(root,6)<<endl; }`,timeComplexity:"Average O(log n), worst O(n) when skewed.",spaceComplexity:"O(h).",commonMistakes:["Inserting duplicates without a rule.","Assuming BST is always balanced."],interviewTips:["If interviewer says BST, use the ordering property to prune search space."],relatedTopicSlugs:["binary-trees","balanced-trees"],problemIds:["validate-binary-search-tree","lowest-common-ancestor-of-a-bst"],visualizerSlug:"bst"},
  {id:"tree-traversals",slug:"tree-traversals",title:"Tree Traversals",stageId:"trees",order:3,summary:"Traversals visit every tree node in a defined order.",whyItMatters:"Traversal patterns are the basis for almost every tree problem.",realWorld:["Serializing structures.","Evaluating expression trees.","Rendering nested UI trees."],prerequisites:["binary-trees"],sections:[{heading:"Orders",body:"Inorder (Left, Root, Right) gives sorted order for BSTs. Preorder (Root, Left, Right) is useful for copying/serialization. Postorder (Left, Right, Root) is useful for deletion/evaluation. Level-order uses BFS."}],pseudocode:`inorder(node): inorder(left); visit(node); inorder(right)`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
struct Node{int val; Node* left; Node* right; Node(int v):val(v),left(nullptr),right(nullptr){}};
void inorder(Node* root, vector<int>& out){ if(!root) return; inorder(root->left,out); out.push_back(root->val); inorder(root->right,out); }
int main(){ Node* root=new Node(4); root->left=new Node(2); root->right=new Node(6); root->left->left=new Node(1); root->left->right=new Node(3);
  vector<int> out; inorder(root,out); for(int v:out) cout<<v<<" "; // 1 2 3 4 6
  return 0; }`,timeComplexity:"O(n).",spaceComplexity:"O(h) recursion/stack.",commonMistakes:["Mixing up order.","Forgetting to handle null root."],interviewTips:["Know recursive and iterative forms (iterative uses an explicit stack)."],relatedTopicSlugs:["binary-trees","dfs","bfs"],problemIds:["binary-tree-inorder-traversal","binary-tree-level-order-traversal"],visualizerSlug:"tree-traversals"},
  {id:"dfs",slug:"dfs",title:"DFS (Depth-First Search)",stageId:"trees",order:4,summary:"DFS explores as deep as possible before backtracking.",whyItMatters:"DFS is used for traversal, path finding, cycle detection, topological sort, and component discovery.",realWorld:["Maze solving.","Dependency resolution.","Detecting cycles."],prerequisites:["tree-traversals"],sections:[{heading:"How it works",body:"Use recursion or an explicit stack. Mark nodes visited to avoid infinite loops in graphs."}],pseudocode:`dfs(node):\n  if visited: return\n  mark visited\n  for nei in neighbors: dfs(nei)`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
void dfs(int u, const vector<vector<int>>& g, vector<bool>& vis){ vis[u]=true; cout<<u<<" "; for(int v:g[u]) if(!vis[v]) dfs(v,g,vis); }
int main(){ vector<vector<int>> g={{1,2},{0,3},{0},{1}}; vector<bool> vis(g.size(),false); dfs(0,g,vis); // 0 1 3 2
  return 0; }`,timeComplexity:"O(V+E) for graphs, O(n) for trees.",spaceComplexity:"O(V).",commonMistakes:["Not marking visited in graphs (infinite loop)."],interviewTips:["DFS is natural for 'explore all paths' and backtracking."],relatedTopicSlugs:["bfs","graph-representation"],problemIds:["number-of-islands","max-area-of-island"],visualizerSlug:"graph-dfs"},
  {id:"bfs",slug:"bfs",title:"BFS (Breadth-First Search)",stageId:"trees",order:5,summary:"BFS explores level by level using a queue.",whyItMatters:"BFS finds shortest paths in unweighted graphs and processes trees by levels.",realWorld:["Shortest route in an unweighted map.","Social network degrees of separation."],prerequisites:["queues","tree-traversals"],sections:[{heading:"How it works",body:"Push start node into a queue, then repeatedly pop front and push unvisited neighbors. The first time you reach a node is via the fewest edges."}],pseudocode:`queue.push(start); mark visited\nwhile queue not empty:\n  cur = queue.pop()\n  for nei in neighbors: if not visited: push`,cppCode:`#include <iostream>
#include <vector>
#include <queue>
using namespace std;
void bfs(int start,const vector<vector<int>>& g){ vector<bool> vis(g.size(),false); queue<int> q; vis[start]=true; q.push(start);
  while(!q.empty()){int u=q.front(); q.pop(); cout<<u<<" "; for(int v:g[u]) if(!vis[v]){vis[v]=true; q.push(v);} } }
int main(){ vector<vector<int>> g={{1,2},{0,3},{0},{1}}; bfs(0,g); // 0 1 2 3
  return 0; }`,timeComplexity:"O(V+E).",spaceComplexity:"O(V).",commonMistakes:["Marking visited when popping instead of when pushing (can cause duplicates in queue)."],interviewTips:["Use BFS for shortest path in unweighted graphs and minimum steps problems."],relatedTopicSlugs:["dfs","graph-representation"],problemIds:["binary-tree-level-order-traversal","rotting-oranges"],visualizerSlug:"graph-bfs"},
  {id:"balanced-trees",slug:"balanced-trees",title:"Balanced Trees",stageId:"trees",order:6,summary:"Balanced trees keep height near log(n) so operations stay fast.",whyItMatters:"Without balancing, a BST can degrade to a linked list (O(n)).",realWorld:["Database indexes (B-trees/B+ trees variants).","Language ordered maps/sets."],prerequisites:["binary-search-trees"],sections:[{heading:"Why balance",body:"A skewed BST has height n. Balanced trees use rotations/rebalancing rules to keep height O(log n)."}],pseudocode:`after insert/delete:\n  update heights\n  rotate if balance factor out of range`,cppCode:`#include <iostream>
#include <algorithm>
using namespace std;
// Example: height helper used by balanced trees.
struct Node{int val; Node* left; Node* right; Node(int v):val(v),left(nullptr),right(nullptr){}};
int height(Node* n){ return n? 1 + max(height(n->left), height(n->right)) : 0; }
int main(){ Node* root=new Node(2); root->left=new Node(1); root->right=new Node(3); cout<<height(root)<<endl; // 2
  return 0; }`,timeComplexity:"O(log n) for balanced BST operations.",spaceComplexity:"O(n).",commonMistakes:["Assuming all BSTs are balanced."],interviewTips:["Know that std::map/set are balanced BSTs (red-black trees) with O(log n) ops."],relatedTopicSlugs:["avl-trees","binary-search-trees"],problemIds:["balanced-binary-tree"]},
  {id:"avl-trees",slug:"avl-trees",title:"AVL Trees",stageId:"trees",order:7,summary:"An AVL tree is a self-balancing BST with balance factor in {-1,0,1}.",whyItMatters:"It guarantees O(log n) height, preventing BST worst-case slowdown.",realWorld:["In-memory ordered indexes where lookups are frequent."],prerequisites:["balanced-trees"],sections:[{heading:"Rotations",body:"After insert/delete, compute balance factor = height(left)-height(right). Use LL, RR, LR, RL rotations to restore balance."}],pseudocode:`insert node (BST)\nupdate height\nbalance = h(left)-h(right)\nrotate if needed`,cppCode:`#include <iostream>
#include <algorithm>
using namespace std;
struct Node{int val,height; Node* left; Node* right; Node(int v):val(v),height(1),left(nullptr),right(nullptr){}};
int h(Node* n){return n?n->height:0;}
int bf(Node* n){return n?h(n->left)-h(n->right):0;}
Node* rightRotate(Node* y){Node* x=y->left; Node* t2=x->right; x->right=y; y->left=t2; y->height=1+max(h(y->left),h(y->right)); x->height=1+max(h(x->left),h(x->right)); return x;}
int main(){ Node* y=new Node(30); y->left=new Node(20); y->left->left=new Node(10); Node* newRoot=rightRotate(y); cout<<newRoot->val<<endl; // 20
  return 0; }`,timeComplexity:"O(log n) search/insert/delete.",spaceComplexity:"O(n).",commonMistakes:["Forgetting to update heights after rotations."],interviewTips:["Usually you explain conceptually; full implementation is rare unless asked."],relatedTopicSlugs:["balanced-trees","segment-trees"],problemIds:["balanced-binary-tree"]},
  {id:"segment-trees",slug:"segment-trees",title:"Segment Trees",stageId:"trees",order:8,summary:"A segment tree answers range queries and supports point/range updates efficiently.",whyItMatters:"Great for range sum/min/max problems with updates where prefix sums are not enough.",realWorld:["Range analytics with updates.","Competitive programming and interval querying."],prerequisites:["binary-trees","prefix-sums"],sections:[{heading:"Idea",body:"Each node represents an interval. Leaves represent elements; internal nodes store combined info (sum/min/max) of children."}],pseudocode:`build over [l,r]\nquery returns combined value for range\nupdate changes a point and rebuilds path`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
struct SegTree{int n; vector<long long> st; SegTree(const vector<int>& a):n(a.size()),st(4*a.size(),0){ if(n) build(1,0,n-1,a);} 
  void build(int p,int l,int r,const vector<int>& a){ if(l==r){st[p]=a[l]; return;} int m=(l+r)/2; build(2*p,l,m,a); build(2*p+1,m+1,r,a); st[p]=st[2*p]+st[2*p+1]; }
  long long query(int p,int l,int r,int ql,int qr){ if(qr<l||r<ql) return 0; if(ql<=l&&r<=qr) return st[p]; int m=(l+r)/2; return query(2*p,l,m,ql,qr)+query(2*p+1,m+1,r,ql,qr);} };
int main(){ SegTree st({1,3,5,7,9,11}); cout<<st.query(1,0,5,1,3)<<endl; // 15
  return 0; }`,timeComplexity:"Build O(n), query/update O(log n).",spaceComplexity:"O(n).",commonMistakes:["Off-by-one interval boundaries.","Not using 4*n size safely."],interviewTips:["Use when array has updates + range queries. For static arrays, prefix sums are simpler."],relatedTopicSlugs:["fenwick-trees","prefix-sums"],problemIds:["range-sum-query-mutable"]},
  {id:"fenwick-trees",slug:"fenwick-trees",title:"Fenwick Trees (Binary Indexed Tree)",stageId:"trees",order:9,summary:"A Fenwick tree supports prefix sums and point updates in O(log n) with low memory.",whyItMatters:"Simpler and smaller than a segment tree for prefix-sum style problems.",realWorld:["Live ranking/counting systems.","Order statistics with updates."],prerequisites:["prefix-sums"],sections:[{heading:"Idea",body:"Stores partial sums in an array indexed by lowest set bit. Query walks down; update walks up."}],pseudocode:`update(i,delta): while i<=n: bit[i]+=delta; i+=i&-i\nquery(i): sum=0; while i>0: sum+=bit[i]; i-=i&-i`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
struct BIT{int n; vector<long long> bit; BIT(int n):n(n),bit(n+1,0){}; void add(int i,long long v){ for(;i<=n;i+=i&-i) bit[i]+=v;} long long sum(int i){ long long s=0; for(;i>0;i-=i&-i) s+=bit[i]; return s;} long long rangeSum(int l,int r){return sum(r)-sum(l-1);} };
int main(){ BIT b(6); vector<int>a={1,3,5,7,9,11}; for(int i=0;i<6;i++) b.add(i+1,a[i]); cout<<b.rangeSum(2,4)<<endl; // 15
  return 0; }`,timeComplexity:"Update/query O(log n).",spaceComplexity:"O(n).",commonMistakes:["Using 0-based indexes directly (BIT is easiest 1-based)."],interviewTips:["Reach for Fenwick when you need dynamic prefix sums."],relatedTopicSlugs:["segment-trees","prefix-sums"],problemIds:["range-sum-query-mutable"]},

  {id:"heaps",slug:"heaps",title:"Min Heap / Max Heap",stageId:"heaps-advanced",order:1,summary:"A heap is a complete binary tree that keeps the min or max at the root.",whyItMatters:"Heaps give fast access to the highest/lowest priority element.",realWorld:["Task schedulers.","Dijkstra's algorithm.","Top K problems."],prerequisites:["binary-trees"],sections:[{heading:"Property",body:"Min-heap: parent <= children. Max-heap: parent >= children. Implemented efficiently as an array."}],pseudocode:`push(x): add end; sift up\npop(): move last to root; sift down`,cppCode:`#include <iostream>
#include <queue>
#include <vector>
using namespace std;
int main(){ priority_queue<int> maxHeap; maxHeap.push(3); maxHeap.push(10); maxHeap.push(5); cout<<maxHeap.top()<<endl; // 10
  priority_queue<int, vector<int>, greater<int>> minHeap; minHeap.push(3); minHeap.push(10); minHeap.push(5); cout<<minHeap.top()<<endl; // 3
  return 0; }`,timeComplexity:"Push/pop O(log n), top O(1).",spaceComplexity:"O(n).",commonMistakes:["Confusing min-heap and max-heap syntax in C++."],interviewTips:["Use heap for 'top K', 'kth largest', or streaming medians (two heaps)."],relatedTopicSlugs:["priority-queue","heap-sort"],problemIds:["kth-largest-element-in-an-array","top-k-frequent-elements"],visualizerSlug:"heap"},
  {id:"priority-queue",slug:"priority-queue",title:"Priority Queue",stageId:"heaps-advanced",order:2,summary:"A priority queue serves elements by priority, not arrival order.",whyItMatters:"Many greedy/graph algorithms need 'give me the best next item' quickly.",realWorld:["Emergency room triage.","OS process scheduling."],prerequisites:["heaps","queues"],sections:[{heading:"Relation to heap",body:"A binary heap is the most common implementation. C++ `priority_queue` is a max-heap by default."}],pseudocode:`pq.push(item, priority)\npq.pop() // highest priority`,cppCode:`#include <iostream>
#include <queue>
using namespace std;
int main(){ priority_queue<pair<int,string>> pq; pq.push({2,"low"}); pq.push({10,"high"}); pq.push({5,"mid"});
  while(!pq.empty()){ cout<<pq.top().second<<" "; pq.pop(); } // high mid low
  return 0; }`,timeComplexity:"Push/pop O(log n).",spaceComplexity:"O(n).",commonMistakes:["Assuming C++ priority_queue gives smallest first (it gives largest)."],interviewTips:["For min-heap: `priority_queue<T, vector<T>, greater<T>>`."],relatedTopicSlugs:["heaps","dijkstra-algorithm"],problemIds:["task-scheduler","kth-largest-element-in-an-array"],visualizerSlug:"heap"},
  {id:"tries",slug:"tries",title:"Tries",stageId:"heaps-advanced",order:3,summary:"A trie is a prefix tree for fast string/prefix lookups.",whyItMatters:"Tries make prefix queries O(length of word), independent of number of stored words.",realWorld:["Autocomplete.","Spell check.","IP routing."],prerequisites:["trees","strings"],sections:[{heading:"Idea",body:"Each edge represents a character. Shared prefixes share nodes. Mark nodes that end a word."}],pseudocode:`insert(word): walk/create nodes per char; mark end\nsearch(word): walk chars; return end marker`,cppCode:`#include <iostream>
#include <unordered_map>
#include <memory>
using namespace std;
struct TrieNode{ bool end=false; unordered_map<char, unique_ptr<TrieNode>> next; };
struct Trie{ TrieNode root; void insert(const string& w){ TrieNode* cur=&root; for(char c:w){ if(!cur->next[c]) cur->next[c]=make_unique<TrieNode>(); cur=cur->next[c].get(); } cur->end=true; }
  bool search(const string& w){ TrieNode* cur=&root; for(char c:w){ if(!cur->next[c]) return false; cur=cur->next[c].get(); } return cur->end; }
  bool startsWith(const string& p){ TrieNode* cur=&root; for(char c:p){ if(!cur->next[c]) return false; cur=cur->next[c].get(); } return true; } };
int main(){ Trie t; t.insert("apple"); cout<<boolalpha<<t.search("apple")<<" "<<t.startsWith("app")<<" "<<t.search("app")<<endl; }`,timeComplexity:"O(L) per insert/search (L = word length).",spaceComplexity:"O(total characters) in worst case.",commonMistakes:["Confusing 'startsWith' and full-word search."],interviewTips:["Mention memory trade-off; for lowercase letters use fixed array[26] for speed."],relatedTopicSlugs:["strings","hash-tables"],problemIds:["implement-trie-prefix-tree","word-search-ii"],visualizerSlug:"trie"},
  {id:"disjoint-set-union",slug:"disjoint-set-union",title:"Disjoint Set Union (Union-Find)",stageId:"heaps-advanced",order:4,summary:"A DSU tracks elements split into disjoint groups with fast union and find.",whyItMatters:"It efficiently answers connectivity questions and powers Kruskal's MST.",realWorld:["Network connectivity.","Grouping accounts/friends.","Kruskal's algorithm."],prerequisites:["arrays"],sections:[{heading:"Operations",body:"find(x) returns the group representative. union(a,b) merges groups. Path compression + union by rank make operations near O(1)." }],pseudocode:`find(x): if parent[x]!=x: parent[x]=find(parent[x]); return parent[x]\nunion(a,b): attach smaller rank under larger`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
struct DSU{ vector<int> parent, rankv; DSU(int n):parent(n),rankv(n,0){ for(int i=0;i<n;i++) parent[i]=i; }
  int find(int x){ if(parent[x]!=x) parent[x]=find(parent[x]); return parent[x]; }
  bool unite(int a,int b){ a=find(a); b=find(b); if(a==b) return false; if(rankv[a]<rankv[b]) swap(a,b); parent[b]=a; if(rankv[a]==rankv[b]) rankv[a]++; return true; } };
int main(){ DSU d(5); d.unite(0,1); d.unite(3,4); cout<<boolalpha<<(d.find(0)==d.find(1))<<" "<<(d.find(0)==d.find(3))<<endl; }`,timeComplexity:"Almost O(1) amortized (inverse Ackermann).",spaceComplexity:"O(n).",commonMistakes:["Forgetting path compression or union by rank (still works but slower)."],interviewTips:["Great for 'are these connected?' and dynamic components."],relatedTopicSlugs:["graphs","kruskal-algorithm"],problemIds:["number-of-provinces","redundant-connection"],visualizerSlug:"union-find"},

  {id:"graph-representation",slug:"graph-representation",title:"Graph Representation",stageId:"graphs",order:1,summary:"Graphs can be represented as adjacency lists, adjacency matrices, or edge lists.",whyItMatters:"The representation affects memory and operation speed.",realWorld:["Road networks.","Social graphs.","Dependency graphs."],prerequisites:["arrays","linked-lists"],sections:[{heading:"Choices",body:"Adjacency list: O(V+E) space, best for sparse graphs. Adjacency matrix: O(V^2), fast edge lookup. Edge list: simple for Kruskal."}],pseudocode:`adj[u].push_back(v)`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
int main(){ int n=4; vector<vector<int>> adj(n);
  auto addEdge=[&](int u,int v){ adj[u].push_back(v); adj[v].push_back(u); };
  addEdge(0,1); addEdge(0,2); addEdge(1,3);
  for(int u=0;u<n;u++){ cout<<u<<": "; for(int v:adj[u]) cout<<v<<" "; cout<<endl; }
  return 0; }`,timeComplexity:"List: O(V+E) space. Matrix: O(V^2).",spaceComplexity:"Depends on representation.",commonMistakes:["Using matrix for large sparse graphs (memory blowup).","Forgetting to add both directions for undirected graph."],interviewTips:["Default to adjacency list unless dense graph or constant-time edge check is needed."],relatedTopicSlugs:["bfs","dfs"],problemIds:["number-of-islands","clone-graph"],visualizerSlug:"graph-bfs"},
  {id:"cycle-detection",slug:"cycle-detection",title:"Cycle Detection",stageId:"graphs",order:4,summary:"Detect whether a graph contains a cycle.",whyItMatters:"Cycles affect dependency ordering, deadlock detection, and validity of structures.",realWorld:["Deadlock detection.","Detecting circular dependencies."],prerequisites:["dfs","graph-representation"],sections:[{heading:"Undirected",body:"DFS: if you reach a visited node that is not the parent, there's a cycle. DSU also works."},{heading:"Directed",body:"Use DFS with recursion-stack (or 3-color marking). A back edge to a node in current stack means cycle."}],pseudocode:`dfs(u,parent):\n  mark visited\n  for v in adj[u]:\n    if not visited: dfs(v,u)\n    else if v != parent: cycle`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
bool dfs(int u,int parent,const vector<vector<int>>& g, vector<bool>& vis){ vis[u]=true; for(int v:g[u]){ if(!vis[v]){ if(dfs(v,u,g,vis)) return true; } else if(v!=parent) return true; } return false; }
int main(){ vector<vector<int>> g={{1},{0,2},{1}}; vector<bool> vis(3,false); cout<<boolalpha<<dfs(0,-1,g,vis)<<endl; // false
  return 0; }`,timeComplexity:"O(V+E).",spaceComplexity:"O(V).",commonMistakes:["Using undirected logic on directed graphs."],interviewTips:["Directed cycle detection is a common prerequisite for course-schedule problems."],relatedTopicSlugs:["dfs","topological-sorting"],problemIds:["course-schedule","redundant-connection"]},
  {id:"topological-sorting",slug:"topological-sorting",title:"Topological Sorting",stageId:"graphs",order:5,summary:"Order nodes of a DAG so every edge goes from earlier to later.",whyItMatters:"Used for dependency resolution and build/task ordering.",realWorld:["Build systems.","Course prerequisites.","Package managers."],prerequisites:["dfs","graph-representation"],sections:[{heading:"Methods",body:"Kahn's algorithm (BFS with indegrees) or DFS postorder reverse. Only valid for DAGs (no cycles)."}],pseudocode:`push nodes with indegree 0 into queue\npop, add to order, reduce neighbors indegree`,cppCode:`#include <iostream>
#include <vector>
#include <queue>
using namespace std;
vector<int> topoKahn(int n, const vector<vector<int>>& g){ vector<int> indeg(n,0), order; for(int u=0;u<n;u++) for(int v:g[u]) indeg[v]++;
  queue<int> q; for(int i=0;i<n;i++) if(indeg[i]==0) q.push(i);
  while(!q.empty()){int u=q.front(); q.pop(); order.push_back(u); for(int v:g[u]) if(--indeg[v]==0) q.push(v);} return order; }
int main(){ vector<vector<int>> g={{1,2},{3},{3},{}}; for(int v:topoKahn(4,g)) cout<<v<<" "; // 0 1 2 3
  return 0; }`,timeComplexity:"O(V+E).",spaceComplexity:"O(V+E).",commonMistakes:["Forgetting to detect impossible cases (cycle) when order size < n."],interviewTips:["Course Schedule = cycle detection / topo sort on directed graph."],relatedTopicSlugs:["cycle-detection","bfs"],problemIds:["course-schedule","course-schedule-ii"],visualizerSlug:"topological-sort"},
  {id:"dijkstra-algorithm",slug:"dijkstra-algorithm",title:"Dijkstra's Algorithm",stageId:"graphs",order:6,summary:"Find shortest paths from a source in a graph with non-negative weights.",whyItMatters:"Core shortest-path algorithm for maps, routing, and network costs.",realWorld:["GPS routing.","Network packet routing."],prerequisites:["graphs","priority-queue"],sections:[{heading:"Idea",body:"Use a min-heap to always expand the closest unfinalized node. Relax edges: if dist[u]+w < dist[v], update dist[v]. Works only with non-negative weights."}],pseudocode:`dist[src]=0; push (0,src)\nwhile pq not empty:\n  (d,u)=pop min\n  for (v,w) in adj[u]: relax`,cppCode:`#include <iostream>
#include <vector>
#include <queue>
using namespace std;
using P = pair<long long,int>;
vector<long long> dijkstra(int n, const vector<vector<pair<int,int>>>& g, int src){ vector<long long> dist(n,1e18); priority_queue<P,vector<P>,greater<P>> pq; dist[src]=0; pq.push({0,src});
  while(!pq.empty()){ auto [d,u]=pq.top(); pq.pop(); if(d!=dist[u]) continue; for(auto [v,w]:g[u]) if(d+w<dist[v]){ dist[v]=d+w; pq.push({dist[v],v}); } } return dist; }
int main(){ vector<vector<pair<int,int>>> g(4); g[0].push_back({1,1}); g[0].push_back({2,4}); g[1].push_back({2,2}); g[1].push_back({3,5}); g[2].push_back({3,1});
  auto d=dijkstra(4,g,0); for(auto x:d) cout<<x<<" "; // 0 1 3 4
  return 0; }`,timeComplexity:"O((V+E) log V) with binary heap.",spaceComplexity:"O(V+E).",commonMistakes:["Using with negative edge weights (use Bellman-Ford).","Not skipping stale heap entries."],interviewTips:["Say 'non-negative weights' when choosing Dijkstra."],relatedTopicSlugs:["bellman-ford","priority-queue"],problemIds:["network-delay-time"],visualizerSlug:"dijkstra"},
  {id:"bellman-ford",slug:"bellman-ford",title:"Bellman-Ford Algorithm",stageId:"graphs",order:7,summary:"Shortest paths from a source that also handles negative weights.",whyItMatters:"Use it when edges can be negative; also detects negative cycles.",realWorld:["Currency arbitrage detection (negative cycles).","Routing with penalties."],prerequisites:["graph-representation"],sections:[{heading:"Idea",body:"Relax all edges V-1 times. If an edge can still relax on the V-th pass, a negative cycle exists."}],pseudocode:`dist[src]=0\nrepeat V-1 times: relax every edge\nif any edge relaxes again: negative cycle`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
struct Edge{int u,v,w;};
int main(){ int n=5; vector<Edge> edges={{0,1,4},{0,2,5},{1,2,-3},{2,3,4},{3,1,6}}; vector<long long> dist(n,1000000000); dist[0]=0;
  for(int i=0;i<n-1;i++) for(auto &e:edges) if(dist[e.u]!=1000000000 && dist[e.u]+e.w<dist[e.v]) dist[e.v]=dist[e.u]+e.w;
  for(auto d:dist) cout<<d<<" "; // 0 4 1 5 1000000000
  return 0; }`,timeComplexity:"O(V*E).",spaceComplexity:"O(V).",commonMistakes:["Forgetting to check for negative cycles when needed."],interviewTips:["If negative edges appear, mention Bellman-Ford (or SPFA) instead of Dijkstra."],relatedTopicSlugs:["dijkstra-algorithm","floyd-warshall"],problemIds:["cheapest-flights-within-k-stops"]},
  {id:"floyd-warshall",slug:"floyd-warshall",title:"Floyd-Warshall Algorithm",stageId:"graphs",order:8,summary:"All-pairs shortest paths using dynamic programming over intermediate nodes.",whyItMatters:"Simple way to compute shortest paths between every pair when V is small.",realWorld:["Dense small networks.","Transitive closure."],prerequisites:["dynamic-programming-intro","graph-representation"],sections:[{heading:"Idea",body:"dp[i][j] = shortest path from i to j using intermediate nodes from 0..k. Try each k as a possible middle node."}],pseudocode:`for k in 0..n-1:\n  for i in 0..n-1:\n    for j in 0..n-1:\n      dist[i][j]=min(dist[i][j], dist[i][k]+dist[k][j])`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
int main(){ const long long INF=1000000000; vector<vector<long long>> d={{0,3,INF,7},{8,0,2,INF},{5,INF,0,1},{2,INF,INF,0}};
  int n=d.size(); for(int k=0;k<n;k++) for(int i=0;i<n;i++) for(int j=0;j<n;j++) if(d[i][k]+d[k][j]<d[i][j]) d[i][j]=d[i][k]+d[k][j];
  cout<<d[0][2]<<" "<<d[3][2]<<endl; // 5 7
  return 0; }`,timeComplexity:"O(V^3).",spaceComplexity:"O(V^2).",commonMistakes:["Loop order must be k, then i, then j."],interviewTips:["Use only for small V (a few hundred)."],relatedTopicSlugs:["dijkstra-algorithm","bellman-ford"],problemIds:["find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance"]},
  {id:"minimum-spanning-tree",slug:"minimum-spanning-tree",title:"Minimum Spanning Tree",stageId:"graphs",order:9,summary:"Connect all nodes with minimum total edge weight and no cycles.",whyItMatters:"MST minimizes connection cost in networks.",realWorld:["Designing cable/road networks.","Clustering (variants)."],prerequisites:["graph-representation","disjoint-set-union"],sections:[{heading:"Algorithms",body:"Kruskal: sort edges and add if they connect different components (DSU). Prim: grow tree from a start node using min edge to frontier (heap)."}],pseudocode:`Kruskal: sort edges by weight; take edge if find(u)!=find(v)`,cppCode:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
struct DSU{vector<int> p; DSU(int n):p(n){for(int i=0;i<n;i++)p[i]=i;} int f(int x){return p[x]==x?x:p[x]=f(p[x]);} bool unite(int a,int b){a=f(a);b=f(b); if(a==b) return false; p[b]=a; return true;}};
int main(){ vector<tuple<int,int,int>> edges={{1,0,1},{3,0,2},{2,1,2}}; sort(edges.begin(),edges.end()); DSU d(3); int cost=0;
  for(auto [w,u,v]:edges) if(d.unite(u,v)) cost+=w; cout<<cost<<endl; // 3
  return 0; }`,timeComplexity:"Kruskal O(E log E). Prim O((V+E) log V).",spaceComplexity:"O(V+E).",commonMistakes:["Using MST on directed graphs (MST is for undirected)."],interviewTips:["Kruskal is easy with DSU; Prim is like Dijkstra for frontier edges."],relatedTopicSlugs:["kruskal-algorithm","prim-algorithm","disjoint-set-union"],problemIds:["min-cost-to-connect-all-points"]},
  {id:"prim-algorithm",slug:"prim-algorithm",title:"Prim's Algorithm",stageId:"graphs",order:10,summary:"Build an MST by repeatedly adding the cheapest edge leaving the current tree.",whyItMatters:"Efficient for dense graphs and easy to understand via greedy frontier growth.",realWorld:["Network design starting from a hub."],prerequisites:["priority-queue","minimum-spanning-tree"],sections:[{heading:"Idea",body:"Start at any node. Push its edges to a min-heap. Repeatedly pick the smallest edge that connects a new node."}],pseudocode:`push edges from start\nwhile heap not empty:\n  take smallest edge to unvisited node\n  add node to MST`,cppCode:`#include <iostream>
#include <vector>
#include <queue>
using namespace std;
int prim(int n,const vector<vector<pair<int,int>>>& g){ vector<bool> used(n,false); priority_queue<pair<int,int>,vector<pair<int,int>>,greater<pair<int,int>>> pq; pq.push({0,0}); int cost=0, taken=0;
  while(!pq.empty()&&taken<n){ auto [w,u]=pq.top(); pq.pop(); if(used[u]) continue; used[u]=true; cost+=w; taken++; for(auto [v,wt]:g[u]) if(!used[v]) pq.push({wt,v}); } return cost; }
int main(){ vector<vector<pair<int,int>>> g(3); g[0].push_back({1,1}); g[1].push_back({0,1}); g[0].push_back({2,3}); g[2].push_back({0,3}); g[1].push_back({2,2}); g[2].push_back({1,2}); cout<<prim(3,g)<<endl; // 3
  return 0; }`,timeComplexity:"O((V+E) log V).",spaceComplexity:"O(V+E).",commonMistakes:["Adding already-visited nodes."],interviewTips:["Compare with Kruskal: Prim grows one tree; Kruskal merges forests."],relatedTopicSlugs:["minimum-spanning-tree","dijkstra-algorithm"],problemIds:["min-cost-to-connect-all-points"]},
  {id:"kruskal-algorithm",slug:"kruskal-algorithm",title:"Kruskal's Algorithm",stageId:"graphs",order:11,summary:"Build an MST by adding cheapest edges that don't form cycles.",whyItMatters:"Simple and practical with DSU; great for edge-list graphs.",realWorld:["Laying minimum-cost network cables."],prerequisites:["disjoint-set-union","minimum-spanning-tree"],sections:[{heading:"Idea",body:"Sort edges by weight. For each edge, union endpoints if they are in different components."}],pseudocode:`sort edges\nfor each edge (u,v,w): if find(u)!=find(v): unite(u,v); add w`,cppCode:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
struct DSU{vector<int> p; DSU(int n):p(n){for(int i=0;i<n;i++)p[i]=i;} int f(int x){return p[x]==x?x:p[x]=f(p[x]);} bool unite(int a,int b){a=f(a);b=f(b); if(a==b) return false; p[b]=a; return true;}};
int main(){ int n=4; vector<array<int,3>> e={{0,1,10},{0,2,6},{0,3,5},{1,3,15},{2,3,4}}; sort(e.begin(),e.end(),[](auto&a,auto&b){return a[2]<b[2];});
  DSU d(n); int cost=0; for(auto &x:e) if(d.unite(x[0],x[1])) cost+=x[2]; cout<<cost<<endl; // 19
  return 0; }`,timeComplexity:"O(E log E).",spaceComplexity:"O(V).",commonMistakes:["Not sorting edges first."],interviewTips:["Kruskal + DSU is a clean pattern to memorize."],relatedTopicSlugs:["minimum-spanning-tree","disjoint-set-union"],problemIds:["min-cost-to-connect-all-points"] ,visualizerSlug:"mst"},
  {id:"strongly-connected-components",slug:"strongly-connected-components",title:"Strongly Connected Components",stageId:"graphs",order:12,summary:"SCCs are maximal groups in a directed graph where every node can reach every other.",whyItMatters:"They reveal cycles/structure in directed graphs and simplify dependency analysis.",realWorld:["Analyzing web link clusters.","Module dependency cycles."],prerequisites:["dfs","graph-representation"],sections:[{heading:"Kosaraju idea",body:"Run DFS to get finish order, reverse graph, then DFS in reverse finish order to collect SCCs."}],pseudocode:`order = dfs finish order on G\nfor node in reverse(order): dfs on reversed graph => one SCC`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
void dfs1(int u,const vector<vector<int>>& g, vector<bool>& vis, vector<int>& order){vis[u]=true; for(int v:g[u]) if(!vis[v]) dfs1(v,g,vis,order); order.push_back(u);} 
void dfs2(int u,const vector<vector<int>>& gr, vector<bool>& vis){vis[u]=true; cout<<u<<" "; for(int v:gr[u]) if(!vis[v]) dfs2(v,gr,vis);} 
int main(){ int n=5; vector<vector<int>> g={{2,3},{0},{1},{4},{}}, gr(n); for(int u=0;u<n;u++) for(int v:g[u]) gr[v].push_back(u);
  vector<bool> vis(n,false); vector<int> order; for(int i=0;i<n;i++) if(!vis[i]) dfs1(i,g,vis,order);
  fill(vis.begin(),vis.end(),false); for(int i=n-1;i>=0;i--){int v=order[i]; if(!vis[v]){ dfs2(v,gr,vis); cout<<"| "; } } // SCCs
  return 0; }`,timeComplexity:"O(V+E).",spaceComplexity:"O(V+E).",commonMistakes:["Using undirected SCC logic (undirected uses connected components)."],interviewTips:["Know the concept and Kosaraju/Tarjan at high level."],relatedTopicSlugs:["topological-sorting","cycle-detection"],problemIds:["course-schedule"]},
];
