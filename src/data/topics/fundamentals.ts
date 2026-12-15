import type { Topic } from "../../types";

export const fundamentalsTopics: Topic[] = [
  {
    id: "time-complexity",
    slug: "time-complexity",
    title: "Time Complexity",
    stageId: "fundamentals",
    order: 1,
    summary: "Learn how to measure how the running time of an algorithm grows as the input gets bigger.",
    whyItMatters:
      "Time complexity lets you compare solutions before you code them. In interviews and real systems, a correct but slow algorithm can fail on large inputs.",
    realWorld: [
      "Choosing a search method for millions of records in a database.",
      "Ensuring a feed-ranking service responds within milliseconds.",
      "Predicting whether a script will finish in seconds or hours as data grows.",
    ],
    prerequisites: [],
    sections: [
      {
        heading: "The core idea",
        body: "Time complexity describes growth, not exact seconds. We count how the number of basic operations scales with input size n. An algorithm that does 3n + 10 steps is still linear because when n becomes large, the n term dominates.",
        bullets: [
          "Ignore constant factors (3n becomes n).",
          "Ignore lower-order terms (n^2 + n becomes n^2).",
          "Focus on the worst case unless stated otherwise.",
        ],
      },
      {
        heading: "Common classes",
        body: "You will see these growth rates again and again:",
        bullets: [
          "O(1) — constant: array index access.",
          "O(log n) — logarithmic: binary search.",
          "O(n) — linear: scanning an array.",
          "O(n log n) — linearithmic: efficient sorting like merge sort.",
          "O(n^2) — quadratic: nested loops over the same input.",
          "O(2^n) — exponential: brute-force subsets.",
        ],
      },
      {
        heading: "How to analyze",
        body: "Count loops and how they change. A single loop over n items is O(n). A loop inside another loop over n is O(n^2). A loop that halves n each time is O(log n). For sequential blocks, add them and keep the dominant term.",
      },
    ],
    pseudocode: `function findMax(array):
    max = array[0]          // O(1)
    for each value in array: // runs n times
        if value > max:
            max = value      // O(1)
    return max               // total: O(n)`,
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

// Returns the maximum value in the array.
// Time: O(n) because we look at every element once.
// Space: O(1) because we only store a few variables.
int findMax(const vector<int>& nums) {
    if (nums.empty()) {
        throw invalid_argument("nums must not be empty");
    }
    int currentMax = nums[0];
    for (int value : nums) {
        if (value > currentMax) {
            currentMax = value;
        }
    }
    return currentMax;
}

int main() {
    vector<int> nums = {4, 2, 9, 7, 5};
    cout << "Max: " << findMax(nums) << endl; // 9
    return 0;
}`,
    timeComplexity: "Depends on the algorithm; analysis is about growth (e.g. O(1), O(n), O(n^2)).",
    spaceComplexity: "Depends on the algorithm; count extra memory used beyond the input.",
    commonMistakes: [
      "Confusing time complexity with actual runtime in seconds.",
      "Forgetting to drop constants and lower-order terms.",
      "Assuming nested loops are always O(n^2) (the bounds may differ).",
      "Ignoring the cost of operations inside the loop (like string concatenation).",
    ],
    interviewTips: [
      "State your time and space complexity out loud after proposing a solution.",
      "Mention the worst case, and note best/average when relevant.",
      "If you improve brute force, explain what changed (e.g. O(n^2) -> O(n) using a hash map).",
    ],
    relatedTopicSlugs: ["space-complexity", "big-o-notation"],
    problemIds: ["two-sum", "contains-duplicate", "maximum-subarray"],
    visualizerSlug: "binary-search",
  },
  {
    id: "space-complexity",
    slug: "space-complexity",
    title: "Space Complexity",
    stageId: "fundamentals",
    order: 2,
    summary: "Measure how much extra memory an algorithm needs as the input grows.",
    whyItMatters:
      "Memory is limited. An algorithm that is fast but uses too much memory can crash or be too expensive. Interviewers expect you to reason about both time and space.",
    realWorld: [
      "Processing large files on a device with limited RAM.",
      "Choosing between an in-place sort and one that needs extra arrays.",
      "Caching results to trade memory for speed in web services.",
    ],
    prerequisites: ["time-complexity"],
    sections: [
      {
        heading: "What counts as space?",
        body: "Space complexity usually means auxiliary (extra) space: memory allocated by your algorithm besides the input. The input itself is sometimes counted separately as total space.",
        bullets: [
          "Variables and pointers: O(1).",
          "A new array of size n: O(n).",
          "A 2D table n x m: O(n*m).",
          "Recursion uses stack space proportional to the maximum call depth.",
        ],
      },
      {
        heading: "In-place algorithms",
        body: "An in-place algorithm uses O(1) extra space (or O(log n) in some definitions). It modifies the input directly instead of creating a full copy. Selection sort is in-place; merge sort typically needs O(n) extra space.",
      },
    ],
    pseudocode: `function sum(array):      // input size n
    total = 0                 // O(1) extra space
    for each value in array:
        total = total + value
    return total`,
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

// Time: O(n)  Space: O(1) extra
long long sumArray(const vector<int>& nums) {
    long long total = 0; // one variable, constant extra space
    for (int value : nums) {
        total += value;
    }
    return total;
}

// Time: O(n)  Space: O(n) extra (creates a copy)
vector<int> doubleValues(const vector<int>& nums) {
    vector<int> result;
    result.reserve(nums.size());
    for (int value : nums) {
        result.push_back(value * 2);
    }
    return result;
}

int main() {
    vector<int> nums = {1, 2, 3, 4};
    cout << sumArray(nums) << endl; // 10
    return 0;
}`,
    timeComplexity: "Not applicable (concept topic).",
    spaceComplexity: "Measures extra memory: O(1), O(n), O(n^2), etc.",
    commonMistakes: [
      "Forgetting recursion stack space (a recursive DFS on n nodes can use O(n) space).",
      "Counting the input twice or not clarifying auxiliary vs total space.",
      "Assuming in-place means no memory at all.",
    ],
    interviewTips: [
      "Always mention space complexity alongside time complexity.",
      "When optimizing, say whether you are trading space for time (hash map) or time for space (recompute).",
    ],
    relatedTopicSlugs: ["time-complexity", "recursion"],
    problemIds: ["reverse-string", "two-sum"],
  },
  {
    id: "big-o-notation",
    slug: "big-o-notation",
    title: "Big O Notation",
    stageId: "fundamentals",
    order: 3,
    summary: "Big O is the language we use to describe upper bounds on algorithm growth.",
    whyItMatters:
      "Big O gives a common vocabulary for engineers. Saying 'this is O(n log n)' communicates performance clearly without machine-specific details.",
    realWorld: [
      "Comparing database index lookup (O(log n)) to a full table scan (O(n)).",
      "Estimating how an API will behave as users grow from 1k to 1M.",
    ],
    prerequisites: ["time-complexity"],
    sections: [
      {
        heading: "Formal meaning (simple version)",
        body: "f(n) is O(g(n)) if, for large enough n, f(n) is at most some constant times g(n). This means g(n) is an upper bound on growth. We use it to describe worst-case behavior most often.",
      },
      {
        heading: "Related notations",
        body: "You may also hear Omega (lower bound) and Theta (tight bound). In interviews, Big O is usually used informally to mean the tight growth rate.",
        bullets: [
          "O (Big O): upper bound — it grows no faster than this.",
          "Ω (Omega): lower bound — it grows at least this fast.",
          "Θ (Theta): tight bound — it grows at this rate.",
        ],
      },
      {
        heading: "Growth comparison",
        body: "From fastest to slowest growing: O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(n^3) < O(2^n) < O(n!). For large n, even small differences in class matter a lot.",
      },
    ],
    pseudocode: `// O(1)
return array[0]

// O(log n)
while low <= high: halve the search range

// O(n)
for each item in array: process item

// O(n log n)
mergeSort(array)`,
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

// O(1) - constant time
int getFirst(const vector<int>& nums) {
    return nums.empty() ? -1 : nums[0];
}

// O(n) - linear time
bool contains(const vector<int>& nums, int target) {
    for (int v : nums) {
        if (v == target) return true;
    }
    return false;
}

// O(n^2) - quadratic time (checks all pairs)
bool hasDuplicatePairBruteforce(const vector<int>& nums) {
    int n = (int)nums.size();
    for (int i = 0; i < n; i++) {
        for (int j = i + 1; j < n; j++) {
            if (nums[i] == nums[j]) return true;
        }
    }
    return false;
}

int main() {
    vector<int> nums = {3, 1, 4, 1};
    cout << getFirst(nums) << endl;                 // 3
    cout << contains(nums, 4) << endl;              // 1
    cout << hasDuplicatePairBruteforce(nums) << endl; // 1
    return 0;
}`,
    timeComplexity: "Notation topic; see examples above.",
    spaceComplexity: "Notation topic; see examples above.",
    commonMistakes: [
      "Saying O(2n) instead of simplifying to O(n).",
      "Treating Big O as exact time rather than growth rate.",
      "Ignoring that constants can matter for small n (but Big O still guides scaling).",
    ],
    interviewTips: [
      "Use Big O to justify why your optimized approach scales better.",
      "Know the Big O of common operations: vector push_back amortized O(1), unordered_map lookup average O(1), sort O(n log n).",
    ],
    relatedTopicSlugs: ["time-complexity", "space-complexity"],
    problemIds: ["contains-duplicate", "binary-search-problem"],
  },
  {
    id: "recursion",
    slug: "recursion",
    title: "Recursion",
    stageId: "fundamentals",
    order: 4,
    summary: "Recursion solves a problem by solving smaller versions of the same problem.",
    whyItMatters:
      "Trees, graphs, backtracking, divide-and-conquer, and dynamic programming all rely on recursive thinking. Understanding recursion makes complex algorithms feel natural.",
    realWorld: [
      "Walking a folder tree (folders inside folders).",
      "Parsing nested JSON/HTML structures.",
      "Evaluating mathematical expressions with nested parentheses.",
    ],
    prerequisites: ["time-complexity"],
    sections: [
      {
        heading: "Two required parts",
        body: "Every correct recursive function needs:",
        bullets: [
          "Base case: when to stop. Without it, recursion runs forever (stack overflow).",
          "Recursive case: how to reduce the problem toward the base case.",
        ],
      },
      {
        heading: "Call stack",
        body: "Each recursive call is placed on the call stack with its own variables. When a base case returns, calls unwind in reverse order. This stack uses memory, so deep recursion has O(depth) space cost.",
      },
      {
        heading: "Recursion vs iteration",
        body: "Any recursion can be written as iteration and vice versa. Recursion is often clearer for tree-like problems; iteration can avoid stack limits and sometimes uses less space.",
      },
    ],
    pseudocode: `function factorial(n):
    if n == 0:            // base case
        return 1
    return n * factorial(n - 1)  // recursive case`,
    cppCode: `#include <iostream>
using namespace std;

// Computes n! recursively.
// Time: O(n)  Space: O(n) due to call stack
long long factorial(int n) {
    if (n < 0) throw invalid_argument("n must be non-negative");
    if (n == 0) return 1;              // base case
    return n * factorial(n - 1);       // recursive case
}

// Sum of array using recursion.
// Time: O(n)  Space: O(n)
int sumFrom(const vector<int>& nums, int index) {
    if (index == (int)nums.size()) return 0; // base case
    return nums[index] + sumFrom(nums, index + 1);
}

int main() {
    cout << factorial(5) << endl; // 120
    return 0;
}`,
    timeComplexity: "Often O(number of calls). Factorial: O(n).",
    spaceComplexity: "O(max recursion depth) for the call stack.",
    commonMistakes: [
      "Missing or unreachable base case (causes infinite recursion).",
      "Not making progress toward the base case.",
      "Recomputing the same subproblem many times (fix with memoization).",
      "Very deep recursion causing stack overflow on large inputs.",
    ],
    interviewTips: [
      "Draw the recursion tree for small inputs to reason about time/space.",
      "Identify overlapping subproblems — that is your cue for DP.",
    ],
    relatedTopicSlugs: ["time-complexity", "space-complexity"],
    problemIds: ["fibonacci-number", "climbing-stairs", "reverse-linked-list"],
    visualizerSlug: "recursion-tree",
  },
  {
    id: "math-for-dsa",
    slug: "math-for-dsa",
    title: "Mathematics for DSA",
    stageId: "fundamentals",
    order: 5,
    summary: "A small set of math tools shows up constantly in algorithm problems.",
    whyItMatters:
      "Many DSA problems use modulo, divisibility, GCD/LCM, powers, logarithms, and combinatorics. Knowing these saves time and prevents bugs.",
    realWorld: [
      "Hash functions use modulo arithmetic.",
      "Cryptography and scheduling use GCD/LCM.",
      "Binary search and tree heights rely on logarithms.",
    ],
    prerequisites: [],
    sections: [
      {
        heading: "Modular arithmetic",
        body: "The modulo operator (%) gives the remainder. It keeps numbers in range and is common in hashing and cyclic problems. Property: (a + b) % m = ((a % m) + (b % m)) % m.",
      },
      {
        heading: "GCD and LCM",
        body: "GCD (greatest common divisor) is the largest number dividing both a and b. Euclid's algorithm computes it efficiently in O(log min(a,b)). LCM(a,b) = a / gcd(a,b) * b.",
      },
      {
        heading: "Logarithms and powers",
        body: "log2(n) answers: how many times can you halve n until you reach 1? That's why binary search is O(log n). Fast exponentiation computes a^n in O(log n) by squaring.",
      },
      {
        heading: "Combinatorics basics",
        body: "Permutations count ordered arrangements; combinations count selections where order doesn't matter. nCk = n! / (k!(n-k)!). These appear in backtracking and DP counting problems.",
      },
    ],
    pseudocode: `function gcd(a, b):
    while b != 0:
        temp = b
        b = a % b
        a = temp
    return a`,
    cppCode: `#include <iostream>
#include <numeric> // std::gcd in C++17
using namespace std;

// Euclid's algorithm for GCD.
// Time: O(log min(a,b))  Space: O(1)
long long gcdValue(long long a, long long b) {
    while (b != 0) {
        long long temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

long long lcmValue(long long a, long long b) {
    if (a == 0 || b == 0) return 0;
    return (a / gcdValue(a, b)) * b;
}

// Fast power: computes (base^exp) % mod.
// Time: O(log exp)  Space: O(1)
long long modPow(long long base, long long exp, long long mod) {
    long long result = 1 % mod;
    base %= mod;
    while (exp > 0) {
        if (exp % 2 == 1) result = (result * base) % mod;
        base = (base * base) % mod;
        exp /= 2;
    }
    return result;
}

int main() {
    cout << gcdValue(48, 18) << endl;      // 6
    cout << lcmValue(4, 6) << endl;        // 12
    cout << modPow(2, 10, 1000) << endl;    // 24
    return 0;
}`,
    timeComplexity: "GCD: O(log min(a,b)). Fast power: O(log exp).",
    spaceComplexity: "O(1) for iterative versions.",
    commonMistakes: [
      "Integer overflow when multiplying before dividing (compute LCM as a/gcd*b).",
      "Negative modulo behavior differences across languages (C++ can return negative).",
      "Off-by-one in combinatorics formulas.",
    ],
    interviewTips: [
      "Use C++17 `std::gcd` when allowed, but know Euclid's algorithm.",
      "For 'power' problems, mention fast exponentiation to avoid O(n) multiplication.",
    ],
    relatedTopicSlugs: ["big-o-notation", "recursion"],
    problemIds: ["fibonacci-number", "climbing-stairs"],
  },
];
