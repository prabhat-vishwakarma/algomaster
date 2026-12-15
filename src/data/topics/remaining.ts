import type { Topic } from "../../types";

export const remainingTopics: Topic[] = [
  // Backtracking
  {id:"subsets",slug:"subsets",title:"Subsets",stageId:"backtracking",order:1,summary:"Generate all subsets (the power set) of a set.",whyItMatters:"Subsets teach the include/exclude decision pattern used across backtracking.",realWorld:["Feature selection combinations.","Permission combinations."],prerequisites:["recursion"],sections:[{heading:"Idea",body:"For each element, make two choices: include it or exclude it. This forms a decision tree with 2^n leaves."}],pseudocode:`backtrack(i, current):\n  if i==n: record current; return\n  backtrack(i+1, current)          // exclude\n  current.add(nums[i]); backtrack(i+1,current); current.remove() // include`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
void dfs(int i, vector<int>& nums, vector<int>& cur, vector<vector<int>>& ans){ if(i==(int)nums.size()){ans.push_back(cur); return;} dfs(i+1,nums,cur,ans); cur.push_back(nums[i]); dfs(i+1,nums,cur,ans); cur.pop_back(); }
int main(){ vector<int> nums={1,2,3}; vector<int> cur; vector<vector<int>> ans; dfs(0,nums,cur,ans); cout<<ans.size()<<endl; // 8
  return 0; }`,timeComplexity:"O(n * 2^n).",spaceComplexity:"O(n) recursion depth (excluding output).",commonMistakes:["Forgetting to backtrack (pop_back).","Duplicating subsets when input has duplicates (needs sorting + skip)."],interviewTips:["State the decision tree: include or exclude."],relatedTopicSlugs:["permutations","combinations"],problemIds:["subsets"],visualizerSlug:"subsets"},
  {id:"permutations",slug:"permutations",title:"Permutations",stageId:"backtracking",order:2,summary:"Generate all possible orderings of elements.",whyItMatters:"Permutations appear in arrangement, scheduling, and search problems.",realWorld:["Task ordering.","Anagram generation."],prerequisites:["recursion","subsets"],sections:[{heading:"Idea",body:"At each position choose any unused element. Swap or use a used[] array, then backtrack."}],pseudocode:`backtrack(path, used):\n  if path full: record\n  for each choice: if not used: choose; backtrack; undo`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
void backtrack(vector<int>& nums, vector<bool>& used, vector<int>& path, vector<vector<int>>& ans){ if(path.size()==nums.size()){ans.push_back(path); return;} for(int i=0;i<(int)nums.size();i++){ if(used[i]) continue; used[i]=true; path.push_back(nums[i]); backtrack(nums,used,path,ans); path.pop_back(); used[i]=false; } }
int main(){ vector<int> nums={1,2,3}; vector<bool> used(nums.size(),false); vector<int> path; vector<vector<int>> ans; backtrack(nums,used,path,ans); cout<<ans.size()<<endl; // 6
  return 0; }`,timeComplexity:"O(n * n!).",spaceComplexity:"O(n).",commonMistakes:["Not restoring used/path state after recursion."],interviewTips:["Permutations = ordering; combinations = selection."],relatedTopicSlugs:["subsets","combinations"],problemIds:["permutations"],visualizerSlug:"permutations"},
  {id:"combinations",slug:"combinations",title:"Combinations",stageId:"backtracking",order:3,summary:"Choose k elements from n where order does not matter.",whyItMatters:"Combinations model selection problems and avoid duplicate orderings.",realWorld:["Choosing a team of k members.","Lottery number selection."],prerequisites:["subsets"],sections:[{heading:"Idea",body:"Build candidates in increasing order to avoid duplicates. At each step pick next index >= start."}],pseudocode:`backtrack(start, path):\n  if path.size()==k: record\n  for i from start to n: choose i; backtrack(i+1); undo`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
void backtrack(int start,int n,int k, vector<int>& path, vector<vector<int>>& ans){ if((int)path.size()==k){ans.push_back(path); return;} for(int i=start;i<=n;i++){ path.push_back(i); backtrack(i+1,n,k,path,ans); path.pop_back(); } }
int main(){ vector<int> path; vector<vector<int>> ans; backtrack(1,4,2,path,ans); cout<<ans.size()<<endl; // 6
  return 0; }`,timeComplexity:"O(k * C(n,k)).",spaceComplexity:"O(k).",commonMistakes:["Allowing reuse when not intended or going backward causing duplicates."],interviewTips:["Use `start` index to enforce order and prevent duplicates."],relatedTopicSlugs:["subsets","combination-sum"],problemIds:["combinations"]},
  {id:"n-queens",slug:"n-queens",title:"N-Queens",stageId:"backtracking",order:4,summary:"Place N queens on an N×N board so none attack each other.",whyItMatters:"Classic constraint-satisfaction backtracking problem.",realWorld:["Constraint scheduling/resource placement analogies."],prerequisites:["backtracking","recursion"],sections:[{heading:"Constraints",body:"No two queens share row, column, or diagonal. Place one queen per row and try safe columns."}],pseudocode:`place row by row:\n  for col in 0..n-1:\n    if safe: place; recurse row+1; remove`,cppCode:`#include <iostream>
#include <vector>
#include <string>
using namespace std;
bool safe(const vector<string>& b,int r,int c,int n){ for(int i=0;i<r;i++) if(b[i][c]=='Q') return false; for(int i=r-1,j=c-1;i>=0&&j>=0;i--,j--) if(b[i][j]=='Q') return false; for(int i=r-1,j=c+1;i>=0&&j<n;i--,j++) if(b[i][j]=='Q') return false; return true; }
void solve(int r,int n,vector<string>& b,vector<vector<string>>& ans){ if(r==n){ans.push_back(b); return;} for(int c=0;c<n;c++){ if(!safe(b,r,c,n)) continue; b[r][c]='Q'; solve(r+1,n,b,ans); b[r][c]='.'; } }
int main(){ int n=4; vector<string> b(n,string(n,'.')); vector<vector<string>> ans; solve(0,n,b,ans); cout<<ans.size()<<endl; // 2
  return 0; }`,timeComplexity:"O(N!) upper bound with pruning.",spaceComplexity:"O(N^2) for board.",commonMistakes:["Missing diagonal checks.","Forgetting to remove queen on backtrack."],interviewTips:["Explain pruning: one queen per row reduces search drastically."],relatedTopicSlugs:["permutations","sudoku-solver"],problemIds:["n-queens"],visualizerSlug:"n-queens"},
  {id:"sudoku-solver",slug:"sudoku-solver",title:"Sudoku Solver",stageId:"backtracking",order:5,summary:"Fill a Sudoku board by trying valid digits and backtracking on conflicts.",whyItMatters:"Shows backtracking with multiple constraints.",realWorld:["Constraint solving puzzles."],prerequisites:["backtracking"],sections:[{heading:"Idea",body:"Find an empty cell, try digits 1-9 that are valid in row/col/box, recurse. If stuck, undo and try next digit."}],pseudocode:`find empty cell\nfor d in 1..9: if valid: place d; solve(); remove d\nreturn false`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
bool ok(const vector<vector<char>>& b,int r,int c,char d){ for(int i=0;i<9;i++){ if(b[r][i]==d||b[i][c]==d) return false; int br=3*(r/3)+i/3, bc=3*(c/3)+i%3; if(b[br][bc]==d) return false; } return true; }
bool solve(vector<vector<char>>& b){ for(int r=0;r<9;r++) for(int c=0;c<9;c++) if(b[r][c]=='.'){ for(char d='1'; d<='9'; d++){ if(ok(b,r,c,d)){ b[r][c]=d; if(solve(b)) return true; b[r][c]='.'; } } return false; } return true; }
int main(){ vector<vector<char>> b(9, vector<char>(9,'.')); cout<<boolalpha<<solve(b)<<endl; // true (empty board)
  return 0; }`,timeComplexity:"Exponential in worst case; heavily pruned in practice.",spaceComplexity:"O(1) extra besides board (recursion depth up to 81).",commonMistakes:["Not checking 3x3 box correctly."],interviewTips:["Mention constraint checks and possible heuristics (MRV) as optimization."],relatedTopicSlugs:["n-queens","backtracking"],problemIds:["sudoku-solver"]},
  {id:"combination-sum",slug:"combination-sum",title:"Combination Sum",stageId:"backtracking",order:6,summary:"Find combinations that sum to a target (often allowing reuse).",whyItMatters:"Combines backtracking with pruning by remaining sum.",realWorld:["Making change with allowed denominations (combinatorial form)."],prerequisites:["combinations"],sections:[{heading:"Idea",body:"Try candidates in order. If same number can be reused, recurse with same index; otherwise use i+1. Prune when sum exceeds target."}],pseudocode:`backtrack(start, remaining, path):\n  if remaining==0: record\n  for i from start: if nums[i]<=remaining: choose; backtrack(i, remaining-nums[i]); undo`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
void dfs(int start,int remain,vector<int>& cand,vector<int>& path,vector<vector<int>>& ans){ if(remain==0){ans.push_back(path); return;} for(int i=start;i<(int)cand.size();i++){ if(cand[i]>remain) continue; path.push_back(cand[i]); dfs(i,remain-cand[i],cand,path,ans); path.pop_back(); } }
int main(){ vector<int> cand={2,3,6,7}; vector<int> path; vector<vector<int>> ans; dfs(0,7,cand,path,ans); cout<<ans.size()<<endl; // 2
  return 0; }`,timeComplexity:"Exponential (depends on branching).",spaceComplexity:"O(target/minVal) recursion depth.",commonMistakes:["Allowing duplicates by restarting from 0 instead of start."],interviewTips:["Sort candidates to prune early."],relatedTopicSlugs:["combinations","subsets"],problemIds:["combination-sum"]},

  // Greedy
  {id:"activity-selection",slug:"activity-selection",title:"Activity Selection",stageId:"greedy",order:1,summary:"Select the maximum number of non-overlapping activities.",whyItMatters:"A foundational greedy proof: choose the earliest finishing activity.",realWorld:["Scheduling meetings in one room."],prerequisites:["sorting-searching"],sections:[{heading:"Greedy choice",body:"Sort by finish time and pick the next activity that starts after the last selected finish."}],pseudocode:`sort by end time\ncount=0; lastEnd=-inf\nfor each activity: if start>=lastEnd: take it`,cppCode:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main(){ vector<pair<int,int>> a={{1,3},{2,4},{0,6},{5,7},{8,9},{5,9}}; sort(a.begin(),a.end(),[](auto &x,auto &y){return x.second<y.second;});
  int count=0,lastEnd=-1000000000; for(auto &p:a){ if(p.first>=lastEnd){ count++; lastEnd=p.second; } } cout<<count<<endl; // 4
  return 0; }`,timeComplexity:"O(n log n) for sorting.",spaceComplexity:"O(1) extra.",commonMistakes:["Sorting by start time instead of finish time."],interviewTips:["Explain why earliest finish leaves most room for others."],relatedTopicSlugs:["interval-scheduling","greedy"],problemIds:["non-overlapping-intervals"]},
  {id:"interval-scheduling",slug:"interval-scheduling",title:"Interval Scheduling",stageId:"greedy",order:2,summary:"Handle overlapping intervals: merge, select, or remove conflicts.",whyItMatters:"Interval problems are common in interviews and calendars.",realWorld:["Calendar conflicts.","Meeting rooms."],prerequisites:["arrays","sorting-searching"],sections:[{heading:"Common patterns",body:"Sort by start to merge intervals; sort by end to minimize removals; use min-heap for meeting rooms."}],pseudocode:`sort intervals by start\nmerge when current.start <= last.end`,cppCode:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main(){ vector<vector<int>> intervals={{1,3},{2,6},{8,10},{15,18}}; sort(intervals.begin(),intervals.end()); vector<vector<int>> merged; 
  for(auto &it:intervals){ if(merged.empty()||merged.back()[1]<it[0]) merged.push_back(it); else merged.back()[1]=max(merged.back()[1],it[1]); }
  for(auto &m:merged) cout<<"["<<m[0]<<","<<m[1]<<"] "; // [1,6] [8,10] [15,18]
  return 0; }`,timeComplexity:"O(n log n).",spaceComplexity:"O(n) for output.",commonMistakes:["Not sorting first.","Using wrong overlap condition."],interviewTips:["Draw timelines; boundary conditions matter (<= vs <)."],relatedTopicSlugs:["activity-selection","greedy"],problemIds:["merge-intervals","non-overlapping-intervals"]},
  {id:"jump-game",slug:"jump-game",title:"Jump Game",stageId:"greedy",order:3,summary:"Determine if you can reach the last index by jumping forward.",whyItMatters:"A clean greedy problem with a simple invariant.",realWorld:["Reachability with limited moves/resources."],prerequisites:["arrays"],sections:[{heading:"Greedy idea",body:"Track the farthest index reachable so far. If current index is beyond farthest, you're stuck."}],pseudocode:`farthest=0\nfor i in 0..n-1:\n  if i>farthest: return false\n  farthest=max(farthest,i+nums[i])\nreturn true`,cppCode:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
bool canJump(const vector<int>& nums){ int farthest=0; for(int i=0;i<(int)nums.size();i++){ if(i>farthest) return false; farthest=max(farthest,i+nums[i]); } return true; }
int main(){ cout<<boolalpha<<canJump({2,3,1,1,4})<<" "<<canJump({3,2,1,0,4})<<endl; // true false
  return 0; }`,timeComplexity:"O(n).",spaceComplexity:"O(1).",commonMistakes:["Trying to simulate every path (exponential) instead of tracking farthest reach."],interviewTips:["State the invariant: all indices <= farthest are reachable."],relatedTopicSlugs:["greedy","dynamic-programming-intro"],problemIds:["jump-game"]},
  {id:"fractional-knapsack",slug:"fractional-knapsack",title:"Fractional Knapsack",stageId:"greedy",order:4,summary:"Maximize value with a weight limit when you can take fractions of items.",whyItMatters:"Shows where greedy is optimal (fractional) vs not (0/1 knapsack).",realWorld:["Resource allocation where materials are divisible."],prerequisites:["greedy","sorting-searching"],sections:[{heading:"Greedy choice",body:"Take items in descending value/weight ratio. Because fractions are allowed, the best local ratio choice is globally optimal."}],pseudocode:`sort by value/weight desc\nfor item in items: take as much as fits`,cppCode:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int main(){ vector<pair<double,pair<double,double>>> items; // ratio, {value,weight}
  vector<pair<double,double>> vw={{60,10},{100,20},{120,30}}; for(auto &p:vw) items.push_back({p.first/p.second,p}); sort(items.rbegin(),items.rend());
  double cap=50, value=0; for(auto &it:items){ double take=min(cap,it.second.second); value+=take*it.first; cap-=take; }
  cout<<value<<endl; // 240
  return 0; }`,timeComplexity:"O(n log n).",spaceComplexity:"O(n).",commonMistakes:["Using fractional greedy for 0/1 knapsack (wrong)."],interviewTips:["Mention the contrast with 0/1 Knapsack (needs DP)."],relatedTopicSlugs:["knapsack","greedy"],problemIds:["fractional-knapsack-practice"]},
  {id:"huffman-coding",slug:"huffman-coding",title:"Huffman Coding",stageId:"greedy",order:5,summary:"Build an optimal prefix-free binary code by combining least frequent symbols first.",whyItMatters:"A real-world greedy algorithm used in compression.",realWorld:["ZIP/deflate components.","File compression and encoding."],prerequisites:["heaps","trees"],sections:[{heading:"Idea",body:"Push symbol frequencies into a min-heap. Repeatedly combine two smallest nodes into a new node until one tree remains. Left/right edges form bits."}],pseudocode:`push all frequencies into min-heap\nwhile heap size > 1:\n  a=pop min; b=pop min\n  push node(a.freq+b.freq)`,cppCode:`#include <iostream>
#include <queue>
#include <vector>
using namespace std;
int main(){ // Compute total cost (weighted path length) as a simple demonstration.
  priority_queue<long long, vector<long long>, greater<long long>> pq; for(long long f:{5,9,12,13,16,45}) pq.push(f);
  long long cost=0; while(pq.size()>1){ long long a=pq.top(); pq.pop(); long long b=pq.top(); pq.pop(); cost+=a+b; pq.push(a+b);} 
  cout<<cost<<endl; // 224
  return 0; }`,timeComplexity:"O(n log n).",spaceComplexity:"O(n).",commonMistakes:["Not using a min-heap, making each combine expensive."],interviewTips:["Explain prefix-free property: no code is prefix of another."],relatedTopicSlugs:["heaps","greedy"],problemIds:["huffman-coding-practice"]},

  // Dynamic Programming
  {id:"dynamic-programming-intro",slug:"dynamic-programming-intro",title:"Introduction to DP",stageId:"dynamic-programming",order:1,summary:"DP solves problems by reusing answers to overlapping subproblems.",whyItMatters:"DP turns exponential brute force into polynomial solutions for many optimization/counting problems.",realWorld:["Route optimization.","Text diff (LCS).","Resource allocation."],prerequisites:["recursion"],sections:[{heading:"When DP applies",body:"Look for optimal substructure (optimal solution built from optimal sub-solutions) and overlapping subproblems (same subproblem repeats)."}],pseudocode:`define state\ndefine transition\nset base cases\ncompute in valid order`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
// Fibonacci with memoization. Time: O(n) Space: O(n)
long long fib(int n, vector<long long>& memo){ if(n<=1) return n; if(memo[n]!=-1) return memo[n]; return memo[n]=fib(n-1,memo)+fib(n-2,memo); }
int main(){ int n=10; vector<long long> memo(n+1,-1); cout<<fib(n,memo)<<endl; // 55
  return 0; }`,timeComplexity:"Depends on states * transition cost.",spaceComplexity:"Depends on states stored.",commonMistakes:["Jumping to DP without defining state clearly.","Missing base cases."],interviewTips:["Say: state, transition, base case, answer, order."],relatedTopicSlugs:["memoization","tabulation"],problemIds:["fibonacci-number","climbing-stairs"],visualizerSlug:"fibonacci-dp"},
  {id:"memoization",slug:"memoization",title:"Memoization",stageId:"dynamic-programming",order:2,summary:"Top-down DP: cache results of recursive calls.",whyItMatters:"Easy way to speed up recursive solutions with overlapping subproblems.",realWorld:["Caching expensive function calls."],prerequisites:["recursion","dynamic-programming-intro"],sections:[{heading:"Idea",body:"Before computing, check cache. After computing, store result. Keeps natural recursive structure."}],pseudocode:`if state in memo: return memo[state]\nmemo[state] = compute(...)`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
int climb(int n, vector<int>& memo){ if(n<=2) return n; if(memo[n]!=-1) return memo[n]; return memo[n]=climb(n-1,memo)+climb(n-2,memo); }
int main(){ int n=5; vector<int> memo(n+1,-1); cout<<climb(n,memo)<<endl; // 8
  return 0; }`,timeComplexity:"O(number of states).",spaceComplexity:"O(states + recursion depth).",commonMistakes:["Using mutable global state incorrectly.","Not handling negative/invalid states."],interviewTips:["Start with recursion, then add memo."],relatedTopicSlugs:["tabulation","climbing-stairs"],problemIds:["climbing-stairs","house-robber"],visualizerSlug:"climbing-stairs-dp"},
  {id:"tabulation",slug:"tabulation",title:"Tabulation",stageId:"dynamic-programming",order:3,summary:"Bottom-up DP: fill a table iteratively from base cases.",whyItMatters:"Avoids recursion depth limits and often makes space optimization clearer.",realWorld:["Iterative computation plans."],prerequisites:["dynamic-programming-intro"],sections:[{heading:"Idea",body:"Compute smallest subproblems first, store in array/table, build up to final answer."}],pseudocode:`dp[0]=base\ndp[1]=base\nfor i from 2..n: dp[i]=dp[i-1]+dp[i-2]`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
long long fibTab(int n){ if(n<=1) return n; vector<long long> dp(n+1); dp[0]=0; dp[1]=1; for(int i=2;i<=n;i++) dp[i]=dp[i-1]+dp[i-2]; return dp[n]; }
int main(){ cout<<fibTab(10)<<endl; // 55
  return 0; }`,timeComplexity:"O(n) for Fibonacci.",spaceComplexity:"O(n), can be O(1) optimized.",commonMistakes:["Wrong iteration order (using states before computed)."],interviewTips:["Mention space optimization when only last few states are needed."],relatedTopicSlugs:["memoization","1d-dp"],problemIds:["fibonacci-number","climbing-stairs"],visualizerSlug:"fibonacci-dp"},
  {id:"1d-dp",slug:"1d-dp",title:"1D DP",stageId:"dynamic-programming",order:4,summary:"DP where state fits in one dimension (usually index or amount).",whyItMatters:"Many beginner DP problems are 1D: climbing stairs, house robber, coin change.",realWorld:["Cost/profit over time steps."],prerequisites:["tabulation"],sections:[{heading:"Pattern",body:"dp[i] depends on dp[i-1], dp[i-2], ... Define what dp[i] means clearly."}],pseudocode:`dp[i] = best answer using first i items / ending at i`,cppCode:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
// House Robber. Time: O(n) Space: O(1)
int rob(const vector<int>& nums){ int prev2=0, prev1=0; for(int x:nums){ int cur=max(prev1, prev2+x); prev2=prev1; prev1=cur; } return prev1; }
int main(){ cout<<rob({2,7,9,3,1})<<endl; // 12
  return 0; }`,timeComplexity:"Usually O(n).",spaceComplexity:"O(n) or O(1).",commonMistakes:["Ambiguous state definition."],interviewTips:["Write: dp[i] = ... in words before code."],relatedTopicSlugs:["2d-dp","climbing-stairs"],problemIds:["house-robber","climbing-stairs"],visualizerSlug:"climbing-stairs-dp"},
  {id:"2d-dp",slug:"2d-dp",title:"2D DP",stageId:"dynamic-programming",order:5,summary:"DP with two dimensions, often (i,j) representing two sequences or a grid.",whyItMatters:"Needed for strings (LCS/edit distance) and grids/knapsack states.",realWorld:["Diff tools.","Path planning on grids."],prerequisites:["1d-dp"],sections:[{heading:"Pattern",body:"dp[i][j] stores answer for prefixes/subproblems defined by i and j. Fill row by row or column by column."}],pseudocode:`for i: for j: dp[i][j] = transition(dp[i-1][j], dp[i][j-1], ...)`,cppCode:`#include <iostream>
#include <vector>
using namespace std;
// Unique Paths (m x n). Time: O(m*n) Space: O(n)
int uniquePaths(int m,int n){ vector<int> dp(n,1); for(int i=1;i<m;i++) for(int j=1;j<n;j++) dp[j]+=dp[j-1]; return dp[n-1]; }
int main(){ cout<<uniquePaths(3,7)<<endl; // 28
  return 0; }`,timeComplexity:"O(m*n) typical.",spaceComplexity:"O(m*n) or optimized.",commonMistakes:["Wrong row/col indexing."],interviewTips:["Draw the table for a small example."],relatedTopicSlugs:["grid-dp","longest-common-subsequence"],problemIds:["unique-paths","longest-common-subsequence"],visualizerSlug:"grid-paths-dp"},
  {id:"knapsack",slug:"knapsack",title:"0/1 Knapsack",stageId:"dynamic-programming",order:6,summary:"Choose items with weights/values to maximize value without exceeding capacity; each item used once.",whyItMatters:"A core DP pattern for constrained selection.",realWorld:["Budget-limited project selection.","Cargo loading."],prerequisites:["2d-dp"],sections:[{heading:"State",body:"dp[i][w] = best value using first i items with capacity w. Either skip item i or take it (if it fits)." }],pseudocode:`dp[i][w]=max(dp[i-1][w], value[i]+dp[i-1][w-weight[i]])`,cppCode:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
// 0/1 Knapsack. Time: O(n*W) Space: O(W)
int knapsack(int W,const vector<int>& wt,const vector<int>& val){ vector<int> dp(W+1,0);
  for(int i=0;i<(int)wt.size();i++) for(int w=W; w>=wt[i]; w--) dp[w]=max(dp[w], val[i]+dp[w-wt[i]]);
  return dp[W]; }
int main(){ cout<<knapsack(5,{2,3,4},{4,5,6})<<endl; // 9
  return 0; }`,timeComplexity:"O(n*W).",spaceComplexity:"O(W) optimized.",commonMistakes:["Iterating weights forward in 1D array (turns into unbounded knapsack)."],interviewTips:["Reverse loop for 0/1; forward loop for unbounded."],relatedTopicSlugs:["fractional-knapsack","2d-dp"],problemIds:["partition-equal-subset-sum","coin-change"],visualizerSlug:"knapsack-dp"},
  {id:"longest-common-subsequence",slug:"longest-common-subsequence",title:"Longest Common Subsequence (LCS)",stageId:"dynamic-programming",order:7,summary:"Find the longest sequence appearing in both strings in order (not necessarily contiguous).",whyItMatters:"Classic 2D DP used in diffs and sequence comparison.",realWorld:["File diff tools.","DNA sequence comparison."],prerequisites:["2d-dp","strings"],sections:[{heading:"State",body:"dp[i][j] = LCS length of first i chars of s and first j chars of t. If chars match, 1+dp[i-1][j-1]; else max(dp[i-1][j],dp[i][j-1])."}],pseudocode:`if s[i]==t[j]: dp[i][j]=1+dp[i-1][j-1]\nelse dp[i][j]=max(dp[i-1][j], dp[i][j-1])`,cppCode:`#include <iostream>
#include <vector>
#include <string>
#include <algorithm>
using namespace std;
int lcs(const string& a,const string& b){ int n=a.size(), m=b.size(); vector<vector<int>> dp(n+1, vector<int>(m+1,0));
  for(int i=1;i<=n;i++) for(int j=1;j<=m;j++) dp[i][j] = (a[i-1]==b[j-1]) ? 1+dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1]);
  return dp[n][m]; }
int main(){ cout<<lcs("abcde","ace")<<endl; // 3
  return 0; }`,timeComplexity:"O(n*m).",spaceComplexity:"O(n*m) (can optimize).",commonMistakes:["Confusing subsequence with substring (substring must be contiguous)."],interviewTips:["Be ready to reconstruct the actual LCS by backtracking the table."],relatedTopicSlugs:["longest-increasing-subsequence","2d-dp"],problemIds:["longest-common-subsequence"],visualizerSlug:"lcs-dp"},
  {id:"longest-increasing-subsequence",slug:"longest-increasing-subsequence",title:"Longest Increasing Subsequence (LIS)",stageId:"dynamic-programming",order:8,summary:"Find the length of the longest strictly increasing subsequence.",whyItMatters:"A common DP problem with both O(n^2) and O(n log n) solutions.",realWorld:["Trend analysis.","Version/build progression problems."],prerequisites:["1d-dp","binary-search"],sections:[{heading:"Approaches",body:"DP O(n^2): dp[i]=1+max(dp[j]) for j<i and nums[j]<nums[i]. Patience sorting + binary search gives O(n log n)."}],pseudocode:`tails = []\nfor x in nums:\n  place x in tails (lower_bound)\nreturn len(tails)`,cppCode:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
// LIS O(n log n)
int lengthOfLIS(const vector<int>& nums){ vector<int> tails; for(int x:nums){ auto it=lower_bound(tails.begin(),tails.end(),x); if(it==tails.end()) tails.push_back(x); else *it=x; } return (int)tails.size(); }
int main(){ cout<<lengthOfLIS({10,9,2,5,3,7,101,18})<<endl; // 4
  return 0; }`,timeComplexity:"O(n log n) with binary search.",spaceComplexity:"O(n).",commonMistakes:["Using lower_bound vs upper_bound incorrectly for strictly vs non-decreasing."],interviewTips:["Know both approaches and their trade-offs."],relatedTopicSlugs:["longest-common-subsequence","binary-search"],problemIds:["longest-increasing-subsequence"]},
  {id:"grid-dp",slug:"grid-dp",title:"Grid DP",stageId:"dynamic-programming",order:9,summary:"DP on 2D grids where you move through cells with constraints.",whyItMatters:"Common for path counting and minimum path cost problems.",realWorld:["Robot navigation on maps.","Min-cost routing in grids."],prerequisites:["2d-dp"],sections:[{heading:"Pattern",body:"dp[r][c] depends on valid previous cells (often top and left). Handle boundaries first."}],pseudocode:`dp[0][0]=grid[0][0]\ndp[r][c]=grid[r][c]+min(dp[r-1][c], dp[r][c-1])`,cppCode:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
int minPathSum(vector<vector<int>> g){ int m=g.size(), n=g[0].size(); vector<vector<int>> dp=m?g:vector<vector<int>>(); for(int i=0;i<m;i++) for(int j=0;j<n;j++){ if(i==0&&j==0) continue; int best=1e9; if(i>0) best=min(best,dp[i-1][j]); if(j>0) best=min(best,dp[i][j-1]); dp[i][j]+=best; } return dp.empty()?0:dp[m-1][n-1]; }
int main(){ cout<<minPathSum({{1,3,1},{1,5,1},{4,2,1}})<<endl; // 7
  return 0; }`,timeComplexity:"O(m*n).",spaceComplexity:"O(m*n) or O(n).",commonMistakes:["Forgetting to initialize first row/column."],interviewTips:["Confirm allowed moves (down/right only? 4 directions?)."],relatedTopicSlugs:["2d-dp","unique-paths"],problemIds:["unique-paths","minimum-path-sum"],visualizerSlug:"grid-paths-dp"},
  {id:"tree-dp",slug:"tree-dp",title:"Tree DP",stageId:"dynamic-programming",order:10,summary:"DP computed on trees, usually with DFS from root to leaves and back.",whyItMatters:"Solves optimization problems on hierarchical structures.",realWorld:["Organization/team optimization.","Network design on trees."],prerequisites:["binary-trees","dynamic-programming-intro"],sections:[{heading:"Pattern",body:"Compute dp[node] from dp of children (postorder). Sometimes use rerooting for all-nodes answers."}],pseudocode:`dfs(node):\n  for child: dfs(child)\n  dp[node] = combine(dp[children])`,cppCode:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
struct Node{int val; Node* left; Node* right; Node(int v):val(v),left(nullptr),right(nullptr){}};
// House Robber III style: return {robThis, skipThis}
pair<int,int> dfs(Node* root){ if(!root) return {0,0}; auto l=dfs(root->left); auto r=dfs(root->right); int rob=root->val + l.second + r.second; int skip=max(l.first,l.second)+max(r.first,r.second); return {rob,skip}; }
int main(){ Node* root=new Node(3); root->left=new Node(2); root->right=new Node(3); root->left->right=new Node(3); root->right->right=new Node(1); auto ans=dfs(root); cout<<max(ans.first,ans.second)<<endl; // 7
  return 0; }`,timeComplexity:"O(n).",spaceComplexity:"O(h).",commonMistakes:["Not defining what each DP state represents for a node."],interviewTips:["Postorder is common because children must be solved first."],relatedTopicSlugs:["binary-trees","dfs"],problemIds:["house-robber-iii"]},
  {id:"bitmask-dp",slug:"bitmask-dp",title:"Bitmask DP",stageId:"dynamic-programming",order:11,summary:"Use a bitmask to represent subsets/states compactly in DP.",whyItMatters:"Useful when n is small (<=20) and state is 'which items used'.",realWorld:["TSP-like assignment problems.","Scheduling with small sets."],prerequisites:["bit-manipulation","dynamic-programming-intro"],sections:[{heading:"Idea",body:"Let mask bit i indicate whether item i is used. dp[mask] stores best answer for that subset. Transition by adding an unused bit."}],pseudocode:`dp[0]=0\nfor mask in 0..(1<<n)-1:\n  for i not in mask: dp[mask|1<<i]=best(dp[mask|1<<i], dp[mask]+cost)`,cppCode:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
// Small TSP-like example: min cost to visit all n nodes (n small).
int main(){ const int INF=1000000000; vector<vector<int>> cost={{0,10,15,20},{10,0,35,25},{15,35,0,30},{20,25,30,0}}; int n=cost.size(); vector<vector<int>> dp(1<<n, vector<int>(n,INF)); dp[1][0]=0;
  for(int mask=0;mask<(1<<n);mask++) for(int u=0;u<n;u++) if(dp[mask][u]<INF) for(int v=0;v<n;v++) if(!(mask&(1<<v))) dp[mask|(1<<v)][v]=min(dp[mask|(1<<v)][v], dp[mask][u]+cost[u][v]);
  int ans=INF; for(int u=0;u<n;u++) ans=min(ans, dp[(1<<n)-1][u]+cost[u][0]); cout<<ans<<endl; // 80
  return 0; }`,timeComplexity:"Often O(n^2 * 2^n).",spaceComplexity:"O(n * 2^n).",commonMistakes:["Forgetting n must be small."],interviewTips:["If you see 'n <= 20' and subsets/permutations, think bitmask DP."],relatedTopicSlugs:["bit-manipulation","subsets"],problemIds:["partition-to-k-equal-sum-subsets"]},

  // Advanced
  {id:"bit-manipulation",slug:"bit-manipulation",title:"Bit Manipulation",stageId:"advanced",order:1,summary:"Use binary bit operations for fast low-level tricks and state encoding.",whyItMatters:"Bits give O(1) checks/updates and compact set representations.",realWorld:["Permissions masks.","Compression.","Low-level systems."],prerequisites:["math-for-dsa"],sections:[{heading:"Common ops",body:"AND (&), OR (|), XOR (^), NOT (~), shifts (<< >>). XOR cancels pairs; n & (n-1) clears lowest set bit."}],pseudocode:`isOdd = (n & 1)\nsetBit = n | (1<<k)\nclearBit = n & ~(1<<k)`,cppCode:`#include <iostream>
using namespace std;
int main(){ int n=42; cout<<(n&1)<<" "<<(n<<1)<<" "<<__builtin_popcount((unsigned)n)<<endl; // 0 84 3
  cout<<(5^5)<<" "<<(5^0)<<endl; // 0 5
  return 0; }`,timeComplexity:"O(1) per bit operation.",spaceComplexity:"O(1).",commonMistakes:["Operator precedence (use parentheses).","Signed shift edge cases."],interviewTips:["Know XOR trick and bit counting."],relatedTopicSlugs:["bitmask-dp","math-for-dsa"],problemIds:["single-number","number-of-1-bits"]},
  {id:"sliding-window-advanced",slug:"sliding-window-advanced",title:"Sliding Window (Advanced Patterns)",stageId:"advanced",order:2,summary:"Harder window problems: at-most-k trick, window with counts, and monotonic windows.",whyItMatters:"Many medium/hard string/subarray problems are advanced window variants.",realWorld:["Streaming analytics with constraints."],prerequisites:["sliding-window","hash-tables"],sections:[{heading:"Patterns",body:"'Exactly k' = atMost(k) - atMost(k-1). Use hash map for frequency windows. Combine with deque for window max/min."}],pseudocode:`ans = atMost(k) - atMost(k-1)`,cppCode:`#include <iostream>
#include <vector>
#include <unordered_map>
using namespace std;
int atMost(const vector<int>& nums,int k){ if(k<0) return 0; unordered_map<int,int> cnt; int left=0,ans=0; for(int right=0;right<(int)nums.size();right++){ cnt[nums[right]]++; while((int)cnt.size()>k){ if(--cnt[nums[left]]==0) cnt.erase(nums[left]); left++; } ans += right-left+1; } return ans; }
int main(){ vector<int> a={1,2,1,2,3}; cout<<atMost(a,2)-atMost(a,1)<<endl; // subarrays with exactly 2 distinct
  return 0; }`,timeComplexity:"O(n).",spaceComplexity:"O(k).",commonMistakes:["Forgetting the at-most trick for exact counts."],interviewTips:["When asked for 'exactly K', try atMost(K)-atMost(K-1)."],relatedTopicSlugs:["sliding-window","monotonic-queue"],problemIds:["subarrays-with-k-different-integers","longest-substring-without-repeating-characters"]},
  {id:"monotonic-stack",slug:"monotonic-stack",title:"Monotonic Stack",stageId:"advanced",order:3,summary:"A stack that keeps elements in increasing/decreasing order to answer next-greater/smaller queries.",whyItMatters:"Solves many O(n) problems that look like O(n^2) at first.",realWorld:["Stock span.","Histogram largest rectangle."],prerequisites:["stacks"],sections:[{heading:"Idea",body:"Maintain a stack where values are monotonic. When a new value breaks the order, pop until order is restored; popped elements found their next greater/smaller."}],pseudocode:`for i in 0..n-1:\n  while stack not empty and a[stack.top()] < a[i]:\n    ans[stack.pop()] = a[i]\n  stack.push(i)`,cppCode:`#include <iostream>
#include <vector>
#include <stack>
using namespace std;
vector<int> nextGreater(const vector<int>& a){ int n=a.size(); vector<int> ans(n,-1); stack<int> st; for(int i=0;i<n;i++){ while(!st.empty() && a[st.top()]<a[i]){ ans[st.top()]=a[i]; st.pop(); } st.push(i); } return ans; }
int main(){ for(int v:nextGreater({2,1,2,4,3})) cout<<v<<" "; // 4 2 4 -1 -1
  return 0; }`,timeComplexity:"O(n).",spaceComplexity:"O(n).",commonMistakes:["Storing values instead of indices when index is needed.","Wrong comparison direction."],interviewTips:["'Next greater element' => monotonic decreasing stack."],relatedTopicSlugs:["stacks","sliding-window-advanced"],problemIds:["daily-temperatures","largest-rectangle-in-histogram"],visualizerSlug:"stack"},
  {id:"monotonic-queue",slug:"monotonic-queue",title:"Monotonic Queue",stageId:"advanced",order:4,summary:"A deque that keeps candidates in order to get window min/max in O(1).",whyItMatters:"Key to sliding window maximum and some DP optimizations.",realWorld:["Real-time window max/min metrics."],prerequisites:["deques","sliding-window"],sections:[{heading:"Idea",body:"Keep indices in deque in decreasing order of values for window max. Remove out-of-window indices from front and smaller values from back."}],pseudocode:`for i in 0..n-1:\n  remove front if out of window\n  remove back while a[back] <= a[i]\n  push i\n  window max = a[front]`,cppCode:`#include <iostream>
#include <vector>
#include <deque>
using namespace std;
vector<int> maxSlidingWindow(const vector<int>& a,int k){ deque<int> dq; vector<int> ans; for(int i=0;i<(int)a.size();i++){ if(!dq.empty() && dq.front()==i-k) dq.pop_front(); while(!dq.empty() && a[dq.back()]<=a[i]) dq.pop_back(); dq.push_back(i); if(i>=k-1) ans.push_back(a[dq.front()]); } return ans; }
int main(){ for(int v:maxSlidingWindow({1,3,-1,-3,5,3,6,7},3)) cout<<v<<" "; // 3 3 5 5 6 7
  return 0; }`,timeComplexity:"O(n).",spaceComplexity:"O(k).",commonMistakes:["Storing values instead of indices so you can't expire old elements."],interviewTips:["This is the standard solution for Sliding Window Maximum."],relatedTopicSlugs:["deques","sliding-window"],problemIds:["sliding-window-maximum"]},
  {id:"string-matching",slug:"string-matching",title:"String Matching",stageId:"advanced",order:5,summary:"Find occurrences of a pattern inside a text efficiently.",whyItMatters:"Naive matching is O(n*m); better algorithms reduce this for large texts.",realWorld:["Text search (Ctrl+F).","DNA pattern search."],prerequisites:["strings"],sections:[{heading:"Approaches",body:"Naive, KMP (prefix function), Rabin-Karp (hashing), Z-algorithm. Choose based on needs."}],pseudocode:`for i in 0..n-m:\n  if text[i..i+m]==pattern: report i`,cppCode:`#include <iostream>
#include <string>
#include <vector>
using namespace std;
vector<int> naiveMatch(const string& text,const string& pat){ vector<int> pos; if(pat.empty()) return pos; for(int i=0;i+pat.size()<=text.size();i++){ if(text.compare(i,pat.size(),pat)==0) pos.push_back(i); } return pos; }
int main(){ for(int p:naiveMatch("ababcabc","abc")) cout<<p<<" "; // 2 5
  return 0; }`,timeComplexity:"Naive O(n*m); KMP O(n+m).",spaceComplexity:"Depends on algorithm.",commonMistakes:["Off-by-one in window bounds."],interviewTips:["Know KMP at least conceptually (prefix table)."],relatedTopicSlugs:["kmp","rabin-karp"],problemIds:["find-the-index-of-the-first-occurrence-in-a-string"]},
  {id:"kmp",slug:"kmp",title:"KMP Algorithm",stageId:"advanced",order:6,summary:"Knuth-Morris-Pratt uses a prefix function to avoid re-checking characters.",whyItMatters:"Guarantees linear-time pattern matching.",realWorld:["Search engines/text editors internal matching."],prerequisites:["string-matching"],sections:[{heading:"LPS array",body:"LPS[i] = length of longest proper prefix which is also suffix for pattern[0..i]. On mismatch, jump using LPS instead of restarting."}],pseudocode:`build lps for pattern\nscan text with i,j pointers\non mismatch: j = lps[j-1]`,cppCode:`#include <iostream>
#include <vector>
#include <string>
using namespace std;
vector<int> buildLPS(const string& p){ vector<int> lps(p.size(),0); for(int i=1,len=0;i<(int)p.size();){ if(p[i]==p[len]) lps[i++]=++len; else if(len) len=lps[len-1]; else lps[i++]=0; } return lps; }
int kmpSearch(const string& t,const string& p){ if(p.empty()) return 0; auto lps=buildLPS(p); for(int i=0,j=0;i<(int)t.size();){ if(t[i]==p[j]){i++;j++; if(j==(int)p.size()) return i-j;} else if(j) j=lps[j-1]; else i++; } return -1; }
int main(){ cout<<kmpSearch("sadbutsad","sad")<<endl; // 0
  return 0; }`,timeComplexity:"O(n+m).",spaceComplexity:"O(m).",commonMistakes:["Building LPS incorrectly."],interviewTips:["Explain the 'don't restart from scratch' intuition."],relatedTopicSlugs:["string-matching","rabin-karp"],problemIds:["find-the-index-of-the-first-occurrence-in-a-string"]},
  {id:"rabin-karp",slug:"rabin-karp",title:"Rabin-Karp Algorithm",stageId:"advanced",order:7,summary:"Use rolling hashes to compare substring hashes quickly.",whyItMatters:"Good for multiple pattern search and simple average-case linear matching.",realWorld:["Plagiarism detection (shingling variants).","Multiple pattern matching."],prerequisites:["string-matching","hash-tables"],sections:[{heading:"Idea",body:"Compute hash of pattern and rolling hash of each text window. If hashes match, verify characters to avoid false positives."}],pseudocode:`hp = hash(pattern)\nht = hash(text[0..m-1])\nslide window: update hash in O(1)`,cppCode:`#include <iostream>
#include <string>
using namespace std;
int rabinKarp(const string& text,const string& pat){ if(pat.size()>text.size()) return -1; const long long base=131, mod=1000000007; long long hp=0, ht=0, power=1; for(size_t i=0;i<pat.size();i++){ hp=(hp*base + pat[i])%mod; ht=(ht*base + text[i])%mod; if(i+1<pat.size()) power=(power*base)%mod; }
  if(hp==ht && text.substr(0,pat.size())==pat) return 0;
  for(size_t i=pat.size();i<text.size();i++){ ht=(ht - (text[i-pat.size()]*power)%mod + mod)%mod; ht=(ht*base + text[i])%mod; if(ht==hp && text.substr(i-pat.size()+1,pat.size())==pat) return (int)(i-pat.size()+1); }
  return -1; }
int main(){ cout<<rabinKarp("hello world","world")<<endl; // 6
  return 0; }`,timeComplexity:"Average O(n+m), worst O(n*m) with many collisions.",spaceComplexity:"O(1).",commonMistakes:["Not verifying on hash match (collisions happen).","Negative modulo when subtracting."],interviewTips:["Mention rolling hash and collision verification."],relatedTopicSlugs:["kmp","string-matching"],problemIds:["repeated-string-match"]},
  {id:"advanced-graph-algorithms",slug:"advanced-graph-algorithms",title:"Advanced Graph Algorithms",stageId:"advanced",order:8,summary:"A map of next-level graph topics beyond the core BFS/DFS/shortest-path set.",whyItMatters:"Real systems and harder interviews sometimes need flows, bridges, or bipartite matching.",realWorld:["Network reliability (bridges/articulation points).","Max flow in logistics."],prerequisites:["graphs","dijkstra-algorithm"],sections:[{heading:"What to learn next",body:"Bridges and articulation points (Tarjan), bipartite matching, max flow/min cut, 0-1 BFS, and A* search. Master core graph patterns first."},{heading:"0-1 BFS highlight",body:"When edge weights are only 0 or 1, use a deque: push 0-weight edges to front, 1-weight to back. This gives O(V+E)."}],pseudocode:`0-1 BFS:\nif weight==0: push_front\nelse push_back`,cppCode:`#include <iostream>
#include <deque>
#include <vector>
using namespace std;
// 0-1 BFS example. Time: O(V+E)
int zeroOneBfs(int n, const vector<vector<pair<int,int>>>& g,int src,int dst){ vector<int> dist(n,1e9); deque<int> dq; dist[src]=0; dq.push_front(src);
  while(!dq.empty()){int u=dq.front(); dq.pop_front(); for(auto [v,w]:g[u]){ if(dist[u]+w<dist[v]){ dist[v]=dist[u]+w; if(w==0) dq.push_front(v); else dq.push_back(v);} }} return dist[dst]; }
int main(){ vector<vector<pair<int,int>>> g(4); g[0].push_back({1,0}); g[0].push_back({2,1}); g[1].push_back({2,0}); g[2].push_back({3,1}); cout<<zeroOneBfs(4,g,0,3)<<endl; // 1
  return 0; }`,timeComplexity:"Depends on algorithm (0-1 BFS O(V+E)).",spaceComplexity:"Depends on algorithm.",commonMistakes:["Jumping to advanced graph algorithms before mastering BFS/DFS/Dijkstra."],interviewTips:["For hard graph problems, identify the graph model first."],relatedTopicSlugs:["dijkstra-algorithm","strongly-connected-components"],problemIds:["network-delay-time"]},
];
