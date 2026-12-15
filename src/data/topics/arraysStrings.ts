import type { Topic } from "../../types";

export const arraysStringsTopics: Topic[] = [
  {
    id: "arrays",
    slug: "arrays",
    title: "Arrays",
    stageId: "arrays-strings",
    order: 1,
    summary: "Arrays store elements in contiguous memory so you can access any index instantly.",
    whyItMatters: "Arrays are the base for most DSA problems. Understanding indexing, traversal, and updates is essential before learning harder patterns.",
    realWorld: ["Storing pixels in an image row.", "Keeping daily sales values in order.", "Buffers in audio/video processing."],
    prerequisites: ["time-complexity"],
    sections: [
      { heading: "Core properties", body: "An array gives O(1) access by index because elements are contiguous. Finding a value by scanning is O(n). Inserting/deleting in the middle requires shifting elements.", bullets: ["Access: O(1)", "Search (unsorted): O(n)", "Insert/delete middle: O(n)", "Append (dynamic array): amortized O(1)"] },
      { heading: "Static vs dynamic", body: "A C++ array has fixed size. `std::vector` is a dynamic array that grows automatically. When it runs out of capacity, it allocates a bigger block and copies elements (that's why append is amortized O(1))." },
    ],
    pseudocode: `for i from 0 to n-1:
    print(array[i])`,
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

// Traverse and compute sum.
// Time: O(n)  Space: O(1)
int sumVector(const vector<int>& arr) {
    int sum = 0;
    for (int i = 0; i < (int)arr.size(); i++) {
        sum += arr[i];
    }
    return sum;
}

int main() {
    vector<int> arr = {10, 20, 30, 40};
    cout << sumVector(arr) << endl; // 100
    arr.push_back(50); // amortized O(1)
    cout << arr[2] << endl; // 30
    return 0;
}`,
    timeComplexity: "Access O(1), traversal O(n), insert/delete middle O(n).",
    spaceComplexity: "O(n) to store n elements.",
    commonMistakes: ["Accessing out-of-bounds indices.", "Confusing size and capacity.", "Forgetting that middle insert/delete shifts elements."],
    interviewTips: ["Ask whether the array is sorted — it changes which techniques apply.", "Clarify if you can modify the array in place."],
    relatedTopicSlugs: ["strings", "two-pointers", "binary-search"],
    problemIds: ["two-sum", "best-time-to-buy-and-sell-stock", "contains-duplicate"],
    visualizerSlug: "array-basics",
  },
  {
    id: "strings",
    slug: "strings",
    title: "Strings",
    stageId: "arrays-strings",
    order: 2,
    summary: "Strings are sequences of characters; many array techniques apply to them too.",
    whyItMatters: "Text processing appears everywhere: parsing, validation, matching, and coding interviews.",
    realWorld: ["Search in a document.", "Validating emails/passwords.", "DNA sequence comparison."],
    prerequisites: ["arrays"],
    sections: [
      { heading: "Strings behave like arrays", body: "You can index characters, iterate, and use two pointers/sliding window. In C++, `std::string` is mutable, unlike strings in some other languages." },
      { heading: "Common operations", body: "Comparisons, substring, concatenation, and character counting are frequent. Building strings repeatedly can be costly; prefer appending to a single buffer." , bullets: ["Access: O(1)", "Concatenation can be O(n)", "Comparing two strings: O(min(n,m))"]},
    ],
    pseudocode: `function isPalindrome(s):
    left = 0, right = len(s)-1
    while left < right:
        if s[left] != s[right]: return false
        left++; right--
    return true`,
    cppCode: `#include <iostream>
#include <string>
#include <cctype>
using namespace std;

// Check palindrome (alphanumeric, case-insensitive).
// Time: O(n)  Space: O(1)
bool isPalindrome(const string& s) {
    int left = 0, right = (int)s.size() - 1;
    while (left < right) {
        while (left < right && !isalnum((unsigned char)s[left])) left++;
        while (left < right && !isalnum((unsigned char)s[right])) right--;
        if (tolower((unsigned char)s[left]) != tolower((unsigned char)s[right])) return false;
        left++; right--;
    }
    return true;
}

int main() {
    cout << boolalpha << isPalindrome("A man, a plan, a canal: Panama") << endl; // true
    return 0;
}`,
    timeComplexity: "Typical scans are O(n).",
    spaceComplexity: "O(1) for in-place checks; O(n) when building new strings.",
    commonMistakes: ["Forgetting strings may contain spaces/punctuation/case differences.", "Creating many temporary strings in loops."],
    interviewTips: ["Ask about character set (ASCII/Unicode) and case sensitivity."],
    relatedTopicSlugs: ["arrays", "two-pointers", "sliding-window"],
    problemIds: ["valid-palindrome", "valid-anagram", "longest-substring-without-repeating-characters"],
  },
  {
    id: "prefix-sums",
    slug: "prefix-sums",
    title: "Prefix Sums",
    stageId: "arrays-strings",
    order: 3,
    summary: "Prefix sums precompute cumulative totals so range-sum queries become O(1).",
    whyItMatters: "Many array problems ask repeated range questions. Prefix sums turn O(n) per query into O(1).",
    realWorld: ["Calculating total sales between two dates quickly.", "Image integral images for fast region sums.", "Analytics over time windows."],
    prerequisites: ["arrays"],
    sections: [
      { heading: "Idea", body: "Build an array where prefix[i] = sum of elements from 0 to i-1. Then sum(l, r) = prefix[r+1] - prefix[l]. Building takes O(n), each query O(1)." },
      { heading: "When to use", body: "Use prefix sums when you need many range sums, or when a problem can be transformed into 'find a subarray with sum k'." },
    ],
    pseudocode: `prefix[0] = 0
for i from 0 to n-1:
    prefix[i+1] = prefix[i] + nums[i]
rangeSum(l,r) = prefix[r+1] - prefix[l]`,
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

// Build prefix sums. Time: O(n) build, O(1) query. Space: O(n)
class PrefixSum {
    vector<long long> pref;
public:
    explicit PrefixSum(const vector<int>& nums) : pref(nums.size() + 1, 0) {
        for (size_t i = 0; i < nums.size(); i++) pref[i + 1] = pref[i] + nums[i];
    }
    long long rangeSum(int l, int r) const { // inclusive [l, r]
        return pref[r + 1] - pref[l];
    }
};

int main() {
    PrefixSum ps({2, 4, 6, 8, 10});
    cout << ps.rangeSum(1, 3) << endl; // 18
    return 0;
}`,
    timeComplexity: "O(n) to build, O(1) per range query.",
    spaceComplexity: "O(n) for the prefix array.",
    commonMistakes: ["Off-by-one errors in prefix indexing.", "Using int when sums can overflow (use long long)."],
    interviewTips: ["Mention the prefix-sum + hash-map pattern for subarray-sum-equals-k."],
    relatedTopicSlugs: ["arrays", "sliding-window"],
    problemIds: ["subarray-sum-equals-k", "range-sum-query-immutable"],
    visualizerSlug: "prefix-sums",
  },
  {
    id: "two-pointers",
    slug: "two-pointers",
    title: "Two Pointers",
    stageId: "arrays-strings",
    order: 4,
    summary: "Use two indices moving through data to reduce unnecessary work.",
    whyItMatters: "Two pointers turns many O(n^2) brute-force pair scans into O(n) solutions.",
    realWorld: ["Comparing from both ends of a string.", "Merging two sorted logs.", "Finding pairs matching a budget."],
    prerequisites: ["arrays"],
    sections: [
      { heading: "Common forms", body: "Opposite ends (left/right) for sorted arrays or palindromes. Same direction (slow/fast) for filtering or cycle detection. Both rely on a clear rule for moving pointers." },
      { heading: "Why it works", body: "Each pointer moves monotonically, so total moves are linear. You avoid re-checking pairs that can't be the answer." },
    ],
    pseudocode: `left = 0; right = n-1
while left < right:
    sum = a[left] + a[right]
    if sum == target: return (left,right)
    if sum < target: left++
    else: right--`,
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

// Two Sum II (sorted array). Time: O(n) Space: O(1)
vector<int> twoSumSorted(const vector<int>& nums, int target) {
    int left = 0, right = (int)nums.size() - 1;
    while (left < right) {
        int sum = nums[left] + nums[right];
        if (sum == target) return {left + 1, right + 1}; // 1-based
        if (sum < target) left++;
        else right--;
    }
    return {-1, -1};
}

int main() {
    auto ans = twoSumSorted({2, 7, 11, 15}, 9);
    cout << ans[0] << ", " << ans[1] << endl; // 1, 2
    return 0;
}`,
    timeComplexity: "O(n) because each pointer moves at most n steps.",
    spaceComplexity: "O(1) extra.",
    commonMistakes: ["Using two pointers on an unsorted array when the logic requires sorting.", "Moving the wrong pointer."],
    interviewTips: ["State the pointer-movement invariant: why moving a pointer is safe."],
    relatedTopicSlugs: ["arrays", "binary-search", "sliding-window"],
    problemIds: ["two-sum-ii-input-array-is-sorted", "valid-palindrome", "container-with-most-water"],
    visualizerSlug: "two-pointers",
  },
  {
    id: "sliding-window",
    slug: "sliding-window",
    title: "Sliding Window",
    stageId: "arrays-strings",
    order: 5,
    summary: "Maintain a window over contiguous elements and adjust it as you move.",
    whyItMatters: "Sliding window solves many subarray/substring problems in linear time.",
    realWorld: ["Average temperature over the last 7 days.", "Network rate limiting over a time window.", "Longest unique-character substring in text."],
    prerequisites: ["arrays", "two-pointers"],
    sections: [
      { heading: "Fixed vs variable window", body: "Fixed window: size k stays constant (max sum of size k). Variable window: expand right, shrink left while condition is violated (longest/shortest valid window)." },
      { heading: "Key invariant", body: "The window always represents a candidate answer range. Each index enters and leaves the window at most once, giving O(n)." },
    ],
    pseudocode: `left = 0
for right from 0 to n-1:
    add nums[right] to window
    while window is invalid:
        remove nums[left] from window
        left++
    update answer`,
    cppCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// Max sum subarray of size k. Time: O(n) Space: O(1)
int maxSumFixedWindow(const vector<int>& nums, int k) {
    if ((int)nums.size() < k || k <= 0) return 0;
    int windowSum = 0;
    for (int i = 0; i < k; i++) windowSum += nums[i];
    int best = windowSum;
    for (int right = k; right < (int)nums.size(); right++) {
        windowSum += nums[right] - nums[right - k];
        best = max(best, windowSum);
    }
    return best;
}

int main() {
    cout << maxSumFixedWindow({2,1,5,1,3,2}, 3) << endl; // 9
    return 0;
}`,
    timeComplexity: "O(n) — each element added/removed at most once.",
    spaceComplexity: "O(1) or O(k) depending on window state.",
    commonMistakes: ["Shrinking the window with the wrong condition.", "Forgetting to update the answer at the right moment."],
    interviewTips: ["Say out loud what makes the window valid/invalid."],
    relatedTopicSlugs: ["two-pointers", "prefix-sums"],
    problemIds: ["best-time-to-buy-and-sell-stock", "longest-substring-without-repeating-characters", "minimum-size-subarray-sum"],
    visualizerSlug: "sliding-window",
  },
  {
    id: "kadane-algorithm",
    slug: "kadane-algorithm",
    title: "Kadane's Algorithm",
    stageId: "arrays-strings",
    order: 6,
    summary: "Find the maximum-sum contiguous subarray in linear time.",
    whyItMatters: "It's a classic DP/greedy pattern and a common interview question that teaches local-vs-global optimum thinking.",
    realWorld: ["Best profit period in a series of gains/losses.", "Finding the strongest signal segment."],
    prerequisites: ["arrays"],
    sections: [
      { heading: "Idea", body: "Track the best sum ending at the current index. If the current sum becomes negative, drop it and start fresh — a negative prefix only hurts future sums." },
    ],
    pseudocode: `current = nums[0]; best = nums[0]
for i from 1 to n-1:
    current = max(nums[i], current + nums[i])
    best = max(best, current)
return best`,
    cppCode: `#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

// Maximum subarray sum (Kadane). Time: O(n) Space: O(1)
int maxSubArray(const vector<int>& nums) {
    if (nums.empty()) throw invalid_argument("empty");
    int current = nums[0];
    int best = nums[0];
    for (int i = 1; i < (int)nums.size(); i++) {
        current = max(nums[i], current + nums[i]);
        best = max(best, current);
    }
    return best;
}

int main() {
    cout << maxSubArray({-2,1,-3,4,-1,2,1,-5,4}) << endl; // 6
    return 0;
}`,
    timeComplexity: "O(n).",
    spaceComplexity: "O(1).",
    commonMistakes: ["Initializing best to 0 (fails when all numbers are negative).", "Returning the current sum instead of the global best."],
    interviewTips: ["Explain why resetting on negative prefix is safe."],
    relatedTopicSlugs: ["arrays", "dynamic-programming-intro"],
    problemIds: ["maximum-subarray"],
    visualizerSlug: "kadane",
  },
  {
    id: "binary-search",
    slug: "binary-search",
    title: "Binary Search",
    stageId: "arrays-strings",
    order: 7,
    summary: "Find a target in a sorted space by halving the search range each step.",
    whyItMatters: "Binary search is O(log n) and appears in arrays, answer-space problems, and many interview patterns.",
    realWorld: ["Looking up a word in a dictionary.", "Finding a version that introduced a bug (bisect).", "Database index lookups."],
    prerequisites: ["arrays", "big-o-notation"],
    sections: [
      { heading: "Requirement", body: "Binary search works when the search space is monotonic (sorted, or a true/false boundary). You compare the middle and discard half." },
      { heading: "Variants", body: "Find exact value, lower bound (first >= target), upper bound, or binary search on answer (minimum feasible value)." },
    ],
    pseudocode: `lo = 0; hi = n-1
while lo <= hi:
    mid = lo + (hi-lo)/2
    if nums[mid] == target: return mid
    if nums[mid] < target: lo = mid + 1
    else: hi = mid - 1
return -1`,
    cppCode: `#include <iostream>
#include <vector>
using namespace std;

// Classic binary search. Time: O(log n) Space: O(1)
int binarySearch(const vector<int>& nums, int target) {
    int lo = 0, hi = (int)nums.size() - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2; // avoids overflow
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) lo = mid + 1;
        else hi = mid - 1;
    }
    return -1;
}

int main() {
    vector<int> nums = {1, 3, 5, 7, 9, 11};
    cout << binarySearch(nums, 7) << endl;  // 3
    cout << binarySearch(nums, 4) << endl;  // -1
    return 0;
}`,
    timeComplexity: "O(log n).",
    spaceComplexity: "O(1) iterative, O(log n) recursive.",
    commonMistakes: ["Using (lo+hi)/2 which can overflow in other languages (good habit in C++ too).", "Infinite loops from wrong mid/bounds update.", "Applying to unsorted data."],
    interviewTips: ["Be precise about loop condition (`<=` vs `<`) and boundary moves."],
    relatedTopicSlugs: ["arrays", "big-o-notation"],
    problemIds: ["binary-search-problem", "search-insert-position", "find-minimum-in-rotated-sorted-array"],
    visualizerSlug: "binary-search",
  },
];
