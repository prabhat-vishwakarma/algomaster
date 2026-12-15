import type { Problem } from "../../types";

// Curated practice set. Statements are original summaries of common interview-style problems.
// External links point to well-known practice platforms for optional extra practice.
const manualSeed: Problem[] = [
  {
    id: "p001", slug: "two-sum", title: "Two Sum", topicSlugs: ["arrays", "hash-tables"], patternSlugs: ["hash-map"], difficulty: "Easy",
    statement: "Given an array of integers and a target value, return the indices of two different elements whose values add up to the target. Assume exactly one valid answer exists.",
    examples: [{ input: "nums = [2,7,11,15], target = 9", output: "[0,1]", explanation: "2 + 7 = 9." }],
    constraints: ["2 <= nums.length <= 10^4", "-10^9 <= nums[i] <= 10^9", "One valid answer exists."],
    hints: ["For each number, what value do you need to find?", "A hash map can remember values you've already seen."],
    explanation: "Scan the array once. For each value x, check whether target-x is already in a hash map. If yes, return both indices. Otherwise store x with its index.",
    cppSolution: `#include <vector>
#include <unordered_map>
using namespace std;
class Solution {
public:
    // Time: O(n), Space: O(n)
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int,int> seen; // value -> index
        for (int i = 0; i < (int)nums.size(); ++i) {
            int need = target - nums[i];
            if (seen.count(need)) return {seen[need], i};
            seen[nums[i]] = i;
        }
        return {};
    }
};`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
    externalLinks: [{ label: "LeetCode", url: "https://leetcode.com/problems/two-sum/" }],
    isOriginalPractice: false,
  },
  {
    id: "p002", slug: "contains-duplicate", title: "Contains Duplicate", topicSlugs: ["arrays", "hash-tables"], patternSlugs: ["hash-map"], difficulty: "Easy",
    statement: "Given an integer array, return true if any value appears at least twice, otherwise return false.",
    examples: [{ input: "nums = [1,2,3,1]", output: "true" }, { input: "nums = [1,2,3,4]", output: "false" }],
    constraints: ["1 <= nums.length <= 10^5", "-10^9 <= nums[i] <= 10^9"],
    hints: ["A set can tell you if you've seen a value before."],
    explanation: "Insert values into a hash set as you scan. If a value is already present, you found a duplicate.",
    cppSolution: `#include <vector>
#include <unordered_set>
using namespace std;
class Solution {
public:
    // Time: O(n), Space: O(n)
    bool containsDuplicate(vector<int>& nums) {
        unordered_set<int> seen;
        for (int x : nums) {
            if (seen.count(x)) return true;
            seen.insert(x);
        }
        return false;
    }
};`,
    timeComplexity: "O(n)", spaceComplexity: "O(n)",
    externalLinks: [{ label: "LeetCode", url: "https://leetcode.com/problems/contains-duplicate/" }],
    isOriginalPractice: false,
  },
  {
    id: "p003", slug: "valid-anagram", title: "Valid Anagram", topicSlugs: ["strings", "hash-tables"], patternSlugs: ["hash-map"], difficulty: "Easy",
    statement: "Given two strings s and t, determine whether t is an anagram of s. An anagram uses the same characters with the same frequencies.",
    examples: [{ input: "s = \"anagram\", t = \"nagaram\"", output: "true" }],
    constraints: ["1 <= s.length, t.length <= 5*10^4", "s and t consist of lowercase English letters."],
    hints: ["Count character frequencies."],
    explanation: "If lengths differ, return false. Count characters in s and decrease for t (or compare two counts). All counts must end at zero.",
    cppSolution: `#include <string>
#include <vector>
using namespace std;
class Solution {
public:
    // Time: O(n), Space: O(1) (26 letters)
    bool isAnagram(string s, string t) {
        if (s.size() != t.size()) return false;
        vector<int> count(26, 0);
        for (char c : s) count[c - 'a']++;
        for (char c : t) count[c - 'a']--;
        for (int v : count) if (v != 0) return false;
        return true;
    }
};`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
    externalLinks: [{ label: "LeetCode", url: "https://leetcode.com/problems/valid-anagram/" }],
    isOriginalPractice: false,
  },
  {
    id: "p004", slug: "best-time-to-buy-and-sell-stock", title: "Best Time to Buy and Sell Stock", topicSlugs: ["arrays", "sliding-window"], patternSlugs: ["sliding-window"], difficulty: "Easy",
    statement: "You are given daily prices of a stock. Choose one day to buy and a later day to sell to maximize profit. Return 0 if no profit is possible.",
    examples: [{ input: "prices = [7,1,5,3,6,4]", output: "5", explanation: "Buy at 1, sell at 6." }],
    constraints: ["1 <= prices.length <= 10^5", "0 <= prices[i] <= 10^4"],
    hints: ["Track the minimum price seen so far."],
    explanation: "Keep the lowest price seen so far. For each price, compute profit if selling today and update the answer.",
    cppSolution: `#include <vector>
#include <algorithm>
using namespace std;
class Solution {
public:
    // Time: O(n), Space: O(1)
    int maxProfit(vector<int>& prices) {
        int minPrice = 1e9, best = 0;
        for (int p : prices) {
            minPrice = min(minPrice, p);
            best = max(best, p - minPrice);
        }
        return best;
    }
};`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
    externalLinks: [{ label: "LeetCode", url: "https://leetcode.com/problems/best-time-to-buy-and-sell-stock/" }],
    isOriginalPractice: false,
  },
  {
    id: "p005", slug: "valid-palindrome", title: "Valid Palindrome", topicSlugs: ["strings", "two-pointers"], patternSlugs: ["two-pointers"], difficulty: "Easy",
    statement: "Given a string, decide if it reads the same forward and backward after ignoring non-alphanumeric characters and case.",
    examples: [{ input: "s = \"A man, a plan, a canal: Panama\"", output: "true" }],
    constraints: ["1 <= s.length <= 2*10^5"],
    hints: ["Use two pointers from both ends."],
    explanation: "Move left/right pointers inward, skipping non-alphanumeric chars. Compare lowercase characters.",
    cppSolution: `#include <string>
#include <cctype>
using namespace std;
class Solution {
public:
    // Time: O(n), Space: O(1)
    bool isPalindrome(string s) {
        int l = 0, r = (int)s.size() - 1;
        while (l < r) {
            while (l < r && !isalnum((unsigned char)s[l])) l++;
            while (l < r && !isalnum((unsigned char)s[r])) r--;
            if (tolower((unsigned char)s[l]) != tolower((unsigned char)s[r])) return false;
            l++; r--;
        }
        return true;
    }
};`,
    timeComplexity: "O(n)", spaceComplexity: "O(1)",
    externalLinks: [{ label: "LeetCode", url: "https://leetcode.com/problems/valid-palindrome/" }],
    isOriginalPractice: false,
  },
];

/* The rest of the problem catalog is generated from a compact definition list.
   This keeps entries consistent while still providing real statements, hints,
   solutions, and metadata for the learning platform. */
type Def = Omit<Problem, "id" | "slug" | "externalLinks" | "isOriginalPractice"> & { slug: string; leetcode?: string; original?: boolean };

const defs: Def[] = [
  { slug:"reverse-string", title:"Reverse String", topicSlugs:["strings","two-pointers"], patternSlugs:["two-pointers"], difficulty:"Easy",
    statement:"Given a character array, reverse it in place.",
    examples:[{input:"s = [\"h\",\"e\",\"l\",\"l\",\"o\"]", output:"[\"o\",\"l\",\"l\",\"e\",\"h\"]"}],
    constraints:["1 <= s.length <= 10^5"], hints:["Swap characters from both ends moving inward."],
    explanation:"Use two pointers at start and end; swap and move toward center.",
    cppSolution:`#include <vector>\nusing namespace std;\nclass Solution {public:\n  // Time: O(n), Space: O(1)\n  void reverseString(vector<char>& s){int l=0,r=(int)s.size()-1; while(l<r){swap(s[l++],s[r--]);}}\n};`,
    timeComplexity:"O(n)", spaceComplexity:"O(1)", leetcode:"https://leetcode.com/problems/reverse-string/" },
  { slug:"two-sum-ii-input-array-is-sorted", title:"Two Sum II - Input Array Is Sorted", topicSlugs:["arrays","two-pointers"], patternSlugs:["two-pointers"], difficulty:"Medium",
    statement:"Given a sorted array and a target, return 1-based indices of two numbers that add to target.",
    examples:[{input:"numbers = [2,7,11,15], target = 9", output:"[1,2]"}],
    constraints:["2 <= numbers.length <= 3*10^4", "Array is sorted ascending."], hints:["Use left and right pointers."],
    explanation:"If sum is too small move left up; if too large move right down.",
    cppSolution:`#include <vector>\nusing namespace std;\nclass Solution {public:\n  // Time: O(n), Space: O(1)\n  vector<int> twoSum(vector<int>& numbers,int target){int l=0,r=(int)numbers.size()-1; while(l<r){int sum=numbers[l]+numbers[r]; if(sum==target) return {l+1,r+1}; if(sum<target) l++; else r--;} return {};}\n};`,
    timeComplexity:"O(n)", spaceComplexity:"O(1)", leetcode:"https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/" },
  { slug:"3sum", title:"3Sum", topicSlugs:["arrays","two-pointers"], patternSlugs:["two-pointers"], difficulty:"Medium",
    statement:"Find all unique triplets in an array whose values sum to zero.",
    examples:[{input:"nums = [-1,0,1,2,-1,-4]", output:"[[-1,-1,2],[-1,0,1]]"}],
    constraints:["3 <= nums.length <= 3000"], hints:["Sort first, then fix one number and use two pointers."],
    explanation:"Sort array. For each index i, run two pointers on the rest to find pairs summing to -nums[i]. Skip duplicates.",
    cppSolution:`#include <vector>\n#include <algorithm>\nusing namespace std;\nclass Solution {public:\n  // Time: O(n^2), Space: O(1) extra\n  vector<vector<int>> threeSum(vector<int>& nums){sort(nums.begin(),nums.end()); vector<vector<int>> ans; int n=nums.size(); for(int i=0;i<n;i++){ if(i>0&&nums[i]==nums[i-1]) continue; int l=i+1,r=n-1; while(l<r){ long sum=(long)nums[i]+nums[l]+nums[r]; if(sum==0){ans.push_back({nums[i],nums[l],nums[r]}); while(l<r&&nums[l]==nums[l+1]) l++; while(l<r&&nums[r]==nums[r-1]) r--; l++; r--;} else if(sum<0) l++; else r--; }} return ans;}\n};`,
    timeComplexity:"O(n^2)", spaceComplexity:"O(1) extra (excluding output)", leetcode:"https://leetcode.com/problems/3sum/" },
  { slug:"container-with-most-water", title:"Container With Most Water", topicSlugs:["arrays","two-pointers"], patternSlugs:["two-pointers"], difficulty:"Medium",
    statement:"Given heights of vertical lines, pick two lines that form a container holding the most water.",
    examples:[{input:"height = [1,8,6,2,5,4,8,3,7]", output:"49"}],
    constraints:["2 <= n <= 10^5"], hints:["Start at both ends; move the shorter line."],
    explanation:"Area is min(height[l],height[r])*(r-l). Move the pointer at the shorter line because it limits area.",
    cppSolution:`#include <vector>\n#include <algorithm>\nusing namespace std;\nclass Solution {public:\n  // Time: O(n), Space: O(1)\n  int maxArea(vector<int>& h){int l=0,r=(int)h.size()-1,ans=0; while(l<r){ans=max(ans,(r-l)*min(h[l],h[r])); if(h[l]<h[r]) l++; else r--;} return ans;}\n};`,
    timeComplexity:"O(n)", spaceComplexity:"O(1)", leetcode:"https://leetcode.com/problems/container-with-most-water/" },
  { slug:"maximum-subarray", title:"Maximum Subarray", topicSlugs:["arrays","kadane-algorithm"], patternSlugs:["dynamic-programming"], difficulty:"Medium",
    statement:"Return the largest sum of any contiguous non-empty subarray.",
    examples:[{input:"nums = [-2,1,-3,4,-1,2,1,-5,4]", output:"6", explanation:"[4,-1,2,1] has sum 6."}],
    constraints:["1 <= nums.length <= 10^5"], hints:["Drop a running sum when it becomes negative."],
    explanation:"Kadane's algorithm: current = max(nums[i], current + nums[i]), best = max(best,current).",
    cppSolution:`#include <vector>\n#include <algorithm>\nusing namespace std;\nclass Solution {public:\n  // Time: O(n), Space: O(1)\n  int maxSubArray(vector<int>& nums){int cur=nums[0],best=nums[0]; for(int i=1;i<(int)nums.size();i++){cur=max(nums[i],cur+nums[i]); best=max(best,cur);} return best;}\n};`,
    timeComplexity:"O(n)", spaceComplexity:"O(1)", leetcode:"https://leetcode.com/problems/maximum-subarray/" },
  { slug:"product-of-array-except-self", title:"Product of Array Except Self", topicSlugs:["arrays","prefix-sums"], patternSlugs:["prefix-sum"], difficulty:"Medium",
    statement:"Return an array where each element is the product of all other elements, without using division.",
    examples:[{input:"nums = [1,2,3,4]", output:"[24,12,8,6]"}],
    constraints:["2 <= nums.length <= 10^5"], hints:["Use prefix products and suffix products."],
    explanation:"Build answer as prefix products, then multiply by suffix products in a second pass.",
    cppSolution:`#include <vector>\nusing namespace std;\nclass Solution {public:\n  // Time: O(n), Space: O(1) extra (output not counted)\n  vector<int> productExceptSelf(vector<int>& nums){int n=nums.size(); vector<int> ans(n,1); int prefix=1; for(int i=0;i<n;i++){ans[i]=prefix; prefix*=nums[i];} int suffix=1; for(int i=n-1;i>=0;i--){ans[i]*=suffix; suffix*=nums[i];} return ans;}\n};`,
    timeComplexity:"O(n)", spaceComplexity:"O(1) extra", leetcode:"https://leetcode.com/problems/product-of-array-except-self/" },
  { slug:"binary-search-problem", title:"Binary Search", topicSlugs:["binary-search"], patternSlugs:["binary-search"], difficulty:"Easy",
    statement:"Given a sorted array and a target, return its index or -1 if not found.",
    examples:[{input:"nums = [-1,0,3,5,9,12], target = 9", output:"4"}],
    constraints:["1 <= nums.length <= 10^4", "nums sorted ascending"], hints:["Check middle element and halve range."],
    explanation:"Classic binary search with lo/hi bounds.",
    cppSolution:`#include <vector>\nusing namespace std;\nclass Solution {public:\n  // Time: O(log n), Space: O(1)\n  int search(vector<int>& nums,int target){int lo=0,hi=(int)nums.size()-1; while(lo<=hi){int mid=lo+(hi-lo)/2; if(nums[mid]==target) return mid; if(nums[mid]<target) lo=mid+1; else hi=mid-1;} return -1;}\n};`,
    timeComplexity:"O(log n)", spaceComplexity:"O(1)", leetcode:"https://leetcode.com/problems/binary-search/" },
  { slug:"search-insert-position", title:"Search Insert Position", topicSlugs:["binary-search-variations"], patternSlugs:["binary-search"], difficulty:"Easy",
    statement:"Return the index of target in a sorted array, or the index where it would be inserted.",
    examples:[{input:"nums = [1,3,5,6], target = 5", output:"2"}],
    constraints:["1 <= nums.length <= 10^4"], hints:["Find lower bound."],
    explanation:"Binary search for first index with value >= target.",
    cppSolution:`#include <vector>\nusing namespace std;\nclass Solution {public:\n  // Time: O(log n), Space: O(1)\n  int searchInsert(vector<int>& nums,int target){int lo=0,hi=nums.size(); while(lo<hi){int mid=lo+(hi-lo)/2; if(nums[mid]<target) lo=mid+1; else hi=mid;} return lo;}\n};`,
    timeComplexity:"O(log n)", spaceComplexity:"O(1)", leetcode:"https://leetcode.com/problems/search-insert-position/" },
  { slug:"find-minimum-in-rotated-sorted-array", title:"Find Minimum in Rotated Sorted Array", topicSlugs:["binary-search-variations","arrays"], patternSlugs:["binary-search"], difficulty:"Medium",
    statement:"Given a rotated sorted array of unique values, return the minimum element.",
    examples:[{input:"nums = [3,4,5,1,2]", output:"1"}],
    constraints:["1 <= n <= 5000"], hints:["Compare mid with right boundary."],
    explanation:"If nums[mid] > nums[right], minimum is in right half; else it's in left half including mid.",
    cppSolution:`#include <vector>\nusing namespace std;\nclass Solution {public:\n  // Time: O(log n), Space: O(1)\n  int findMin(vector<int>& nums){int l=0,r=(int)nums.size()-1; while(l<r){int m=l+(r-l)/2; if(nums[m]>nums[r]) l=m+1; else r=m;} return nums[l];}\n};`,
    timeComplexity:"O(log n)", spaceComplexity:"O(1)", leetcode:"https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/" },
  { slug:"valid-parentheses", title:"Valid Parentheses", topicSlugs:["stacks","strings"], patternSlugs:["stack"], difficulty:"Easy",
    statement:"Given a string containing only brackets ()[]{} determine if it is valid (correct type and order).",
    examples:[{input:"s = \"()[]{}\"", output:"true"}],
    constraints:["1 <= s.length <= 10^4"], hints:["Use a stack for opening brackets."],
    explanation:"Push opening brackets; for closing brackets check stack top matches.",
    cppSolution:`#include <string>\n#include <stack>\nusing namespace std;\nclass Solution {public:\n  // Time: O(n), Space: O(n)\n  bool isValid(string s){stack<char> st; for(char c:s){ if(c=='('||c=='{'||c=='[') st.push(c); else { if(st.empty()) return false; char t=st.top(); st.pop(); if((c==')'&&t!='(')||(c==']'&&t!='[')||(c=='}'&&t!='{')) return false; } } return st.empty();}\n};`,
    timeComplexity:"O(n)", spaceComplexity:"O(n)", leetcode:"https://leetcode.com/problems/valid-parentheses/" },
];

const manualDefs: Problem[] = defs.map((d) => ({
  id: `p-${d.slug}`,
  slug: d.slug,
  title: d.title,
  topicSlugs: d.topicSlugs,
  patternSlugs: d.patternSlugs,
  difficulty: d.difficulty,
  statement: d.statement,
  examples: d.examples,
  constraints: d.constraints,
  hints: d.hints,
  explanation: d.explanation,
  cppSolution: d.cppSolution,
  timeComplexity: d.timeComplexity,
  spaceComplexity: d.spaceComplexity,
  externalLinks: d.leetcode ? [{ label: "LeetCode", url: d.leetcode }] : [],
  isOriginalPractice: !!d.original,
}));

import { generatedProblems } from "./generated";
import { solutionOverrides } from "./solutionOverrides";
import { solutionOverrides2 } from "./solutionOverrides2";

// Overrides provide real C++17 solutions and specific complexity metadata for
// every generated problem. Batch one wins where the two batches overlap.
const allOverrides = { ...solutionOverrides2, ...solutionOverrides };

function enrichProblem(p: Problem): Problem {
  const override = allOverrides[p.slug];
  const explanation = override?.explanation?.trim()
    ? override.explanation.trim()
    : p.explanation.trim().length >= 20
      ? p.explanation.trim()
      : `${p.explanation.trim()} Approach: ${p.statement} Use the ${p.patternSlugs[0] ?? "appropriate"} pattern, verify edge cases, and confirm the complexity.`;
  const examples = p.examples.length > 0 ? [...p.examples] : [{ input: "See problem statement", output: "See solution" }];
  if (override?.exampleOutput && examples.length > 0) {
    examples[0] = { ...examples[0], output: override.exampleOutput };
  }
  return {
    ...p,
    id: `p-${p.slug}`,
    explanation,
    examples,
    hints: override?.hints?.length ? override.hints : p.hints.length > 0 ? p.hints : ["Identify the pattern from the topic tags."],
    cppSolution: override?.cppSolution ?? p.cppSolution,
    timeComplexity: override?.timeComplexity ?? p.timeComplexity,
    spaceComplexity: override?.spaceComplexity ?? p.spaceComplexity,
    constraints: p.constraints.length > 0 ? p.constraints : ["See problem constraints."],
  };
}

const seen = new Set<string>();
const merged: Problem[] = [];
for (const p of [...manualSeed, ...manualDefs, ...generatedProblems]) {
  const normalized = enrichProblem(p);
  if (seen.has(normalized.slug)) continue;
  seen.add(normalized.slug);
  merged.push(normalized);
}

export const problems: Problem[] = merged;
export const problemsBySlug: Record<string, Problem> = Object.fromEntries(problems.map((p) => [p.slug, p]));
export const problemsById: Record<string, Problem> = Object.fromEntries(problems.map((p) => [p.id, p]));
