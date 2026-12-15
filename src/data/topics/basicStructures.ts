import type { Topic } from "../../types";

export const basicStructuresTopics: Topic[] = [
  {
    id: "linked-lists", slug: "linked-lists", title: "Linked Lists", stageId: "basic-data-structures", order: 1,
    summary: "A linked list stores elements in nodes connected by pointers.",
    whyItMatters: "Linked lists teach pointer manipulation and enable O(1) insert/delete when you already have the node reference.",
    realWorld: ["Music playlists (next/previous).", "Undo/redo chains.", "Implementing queues and hash-bucket chains."],
    prerequisites: ["arrays"], sections: [
      { heading: "Structure", body: "Each node holds a value and a pointer to the next node (and prev for doubly linked lists). Unlike arrays, nodes are not contiguous, so indexing is O(n) but insertion at a known position is O(1)." },
      { heading: "Variants", body: "Singly linked, doubly linked, and circular linked lists. Choose based on traversal and insertion needs." },
    ],
    pseudocode: `node = head
while node != null:
    visit(node.value)
    node = node.next`,
    cppCode: `#include <iostream>
using namespace std;

struct Node {
    int val;
    Node* next;
    Node(int v) : val(v), next(nullptr) {}
};

// Insert at head. Time: O(1) Space: O(1)
void pushFront(Node*& head, int value) {
    Node* node = new Node(value);
    node->next = head;
    head = node;
}

// Print list. Time: O(n)
void printList(Node* head) {
    for (Node* cur = head; cur; cur = cur->next) {
        cout << cur->val;
        if (cur->next) cout << " -> ";
    }
    cout << endl;
}

int main() {
    Node* head = nullptr;
    pushFront(head, 3);
    pushFront(head, 2);
    pushFront(head, 1);
    printList(head); // 1 -> 2 -> 3
    return 0;
}`,
    timeComplexity: "Access O(n), insert/delete at known node O(1), search O(n).",
    spaceComplexity: "O(n) for n nodes (plus pointer overhead).",
    commonMistakes: ["Losing the head pointer.", "Null pointer dereference.", "Not handling empty list or single-node cases."],
    interviewTips: ["Draw nodes and arrows. Use a dummy head to simplify edge cases."],
    relatedTopicSlugs: ["stacks", "queues", "two-pointers"],
    problemIds: ["reverse-linked-list", "merge-two-sorted-lists", "linked-list-cycle"],
    visualizerSlug: "linked-list",
  },
  {
    id: "stacks", slug: "stacks", title: "Stacks", stageId: "basic-data-structures", order: 2,
    summary: "A stack is a LIFO (last in, first out) data structure.",
    whyItMatters: "Stacks model nested/undo behavior and are used for parsing, DFS, and monotonic-stack problems.",
    realWorld: ["Browser back button.", "Function call stack.", "Undo in editors."],
    prerequisites: ["arrays", "linked-lists"], sections: [
      { heading: "Operations", body: "push adds to top, pop removes from top, peek reads top. All O(1)." },
      { heading: "When to use", body: "Use a stack when the most recent item must be processed first, or when you need to match nested structures." },
    ],
    pseudocode: `stack.push(x)
stack.pop()
stack.top()`,
    cppCode: `#include <iostream>
#include <stack>
#include <string>
using namespace std;

// Valid parentheses. Time: O(n) Space: O(n)
bool isValid(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') st.push(c);
        else {
            if (st.empty()) return false;
            char top = st.top(); st.pop();
            if ((c == ')' && top != '(') || (c == '}' && top != '{') || (c == ']' && top != '['))
                return false;
        }
    }
    return st.empty();
}

int main() {
    cout << boolalpha << isValid("({[]})") << endl; // true
    cout << isValid("(]") << endl; // false
    return 0;
}`,
    timeComplexity: "Push/pop/peek O(1).",
    spaceComplexity: "O(n) for stored elements.",
    commonMistakes: ["Popping from an empty stack.", "Forgetting to check if stack is empty at the end."],
    interviewTips: ["If a problem mentions 'next greater', 'valid parentheses', or 'undo', think stack."],
    relatedTopicSlugs: ["queues", "monotonic-stack"],
    problemIds: ["valid-parentheses", "min-stack", "daily-temperatures"],
    visualizerSlug: "stack",
  },
  {
    id: "queues", slug: "queues", title: "Queues", stageId: "basic-data-structures", order: 3,
    summary: "A queue is a FIFO (first in, first out) data structure.",
    whyItMatters: "Queues process items in arrival order and are the core of BFS and scheduling.",
    realWorld: ["Printer job queue.", "Task scheduling.", "BFS level-by-level traversal."],
    prerequisites: ["arrays"], sections: [
      { heading: "Operations", body: "enqueue (push back), dequeue (pop front), front/peek. All O(1) in a proper queue implementation." },
    ],
    pseudocode: `queue.push(x)   // back
queue.pop()     // front
queue.front()`,
    cppCode: `#include <iostream>
#include <queue>
using namespace std;

int main() {
    queue<int> q;
    q.push(10); // front -> 10
    q.push(20); // front -> 10, 20
    q.push(30);
    cout << q.front() << endl; // 10
    q.pop();                    // removes 10
    cout << q.front() << endl; // 20
    return 0;
}`,
    timeComplexity: "Enqueue/dequeue/front O(1).",
    spaceComplexity: "O(n).",
    commonMistakes: ["Using vector erase/front removal repeatedly (O(n) each). Use std::queue/deque."],
    interviewTips: ["Queue = BFS. If you need shortest path in unweighted graph, think queue."],
    relatedTopicSlugs: ["stacks", "deques", "bfs"],
    problemIds: ["implement-queue-using-stacks", "number-of-recent-calls"],
    visualizerSlug: "queue",
  },
  {
    id: "deques", slug: "deques", title: "Deques", stageId: "basic-data-structures", order: 4,
    summary: "A deque (double-ended queue) allows insertion and removal at both ends.",
    whyItMatters: "Deques power sliding-window-maximum and 0-1 BFS, and can act as both stack and queue.",
    realWorld: ["Browser history (back/forward).", "Task stealing in schedulers.", "Sliding window max/min."],
    prerequisites: ["queues"], sections: [
      { heading: "Operations", body: "push_front, push_back, pop_front, pop_back, front, back — all O(1)." },
    ],
    pseudocode: `dq.push_back(x)
dq.push_front(y)
dq.pop_front()
dq.pop_back()`,
    cppCode: `#include <iostream>
#include <deque>
using namespace std;

int main() {
    deque<int> dq;
    dq.push_back(2);   // [2]
    dq.push_front(1);  // [1,2]
    dq.push_back(3);   // [1,2,3]
    cout << dq.front() << " " << dq.back() << endl; // 1 3
    dq.pop_front();
    cout << dq.front() << endl; // 2
    return 0;
}`,
    timeComplexity: "O(1) at both ends.",
    spaceComplexity: "O(n).",
    commonMistakes: ["Confusing front/back directions."],
    interviewTips: ["Monotonic deque is the key to sliding window maximum in O(n)."],
    relatedTopicSlugs: ["queues", "monotonic-queue"],
    problemIds: ["sliding-window-maximum"],
  },
  {
    id: "hash-tables", slug: "hash-tables", title: "Hash Tables", stageId: "basic-data-structures", order: 5,
    summary: "Hash tables map keys to values with average O(1) lookup, insert, and delete.",
    whyItMatters: "They are the go-to tool for fast lookups, counting, and deduplication.",
    realWorld: ["Database indexes.", "Caching.", "Counting word frequencies."],
    prerequisites: ["arrays"], sections: [
      { heading: "How it works", body: "A hash function converts a key to an index. Collisions happen when two keys map to the same index; they are handled by chaining or open addressing." },
      { heading: "Complexity", body: "Average O(1) for insert/find/delete. Worst case O(n) with bad collisions, but rare with good hash functions." },
    ],
    pseudocode: `map[key] = value
if key in map: use map[key]`,
    cppCode: `#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

// Two Sum using hash map. Time: O(n) Space: O(n)
vector<int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int, int> seen; // value -> index
    for (int i = 0; i < (int)nums.size(); i++) {
        int need = target - nums[i];
        if (seen.count(need)) return {seen[need], i};
        seen[nums[i]] = i;
    }
    return {};
}

int main() {
    auto ans = twoSum({2, 7, 11, 15}, 9);
    cout << ans[0] << " " << ans[1] << endl; // 0 1
    return 0;
}`,
    timeComplexity: "Average O(1) per operation; worst O(n).",
    spaceComplexity: "O(n).",
    commonMistakes: ["Assuming ordered iteration (use map for order, unordered_map for speed).", "Not handling missing keys before access."],
    interviewTips: ["When you need fast lookup by value, think hash map/set."],
    relatedTopicSlugs: ["sets-and-maps", "arrays"],
    problemIds: ["two-sum", "contains-duplicate", "valid-anagram"],
    visualizerSlug: "hash-table",
  },
  {
    id: "sets-and-maps", slug: "sets-and-maps", title: "Sets and Maps", stageId: "basic-data-structures", order: 6,
    summary: "Sets store unique values; maps store key-value pairs. Both come in ordered and unordered forms.",
    whyItMatters: "Choosing the right container affects correctness and performance.",
    realWorld: ["Unique visitors set.", "User ID to profile map.", "Sorted leaderboards (ordered map)."],
    prerequisites: ["hash-tables"], sections: [
      { heading: "C++ choices", body: "`unordered_set/map` use hashing (average O(1)). `set/map` use balanced BSTs (O(log n)) and keep keys sorted." },
    ],
    pseudocode: `set.insert(x)
set.contains(x)
map[key] = value`,
    cppCode: `#include <iostream>
#include <unordered_set>
#include <map>
using namespace std;

int main() {
    unordered_set<int> seen;
    seen.insert(5);
    seen.insert(5); // duplicate ignored
    cout << seen.size() << endl; // 1

    map<string, int> score; // ordered by key
    score["alice"] = 90;
    score["bob"] = 85;
    for (auto& [name, s] : score) cout << name << ":" << s << endl;
    return 0;
}`,
    timeComplexity: "Unordered: average O(1). Ordered: O(log n).",
    spaceComplexity: "O(n).",
    commonMistakes: ["Using ordered containers when order is not needed (slower).", "Iterating unordered containers and expecting sorted order."],
    interviewTips: ["Mention the trade-off: unordered = faster average, ordered = sorted + range queries."],
    relatedTopicSlugs: ["hash-tables"],
    problemIds: ["contains-duplicate", "top-k-frequent-elements"],
  },
];
