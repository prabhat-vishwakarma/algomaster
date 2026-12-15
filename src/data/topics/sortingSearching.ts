import type { Topic } from "../../types";

export const sortingSearchingTopics: Topic[] = [
  { id:"bubble-sort", slug:"bubble-sort", title:"Bubble Sort", stageId:"sorting-searching", order:1,
    summary:"Repeatedly swap adjacent out-of-order elements until the array is sorted.",
    whyItMatters:"It's a simple first sorting algorithm that teaches comparisons, swaps, and invariants.",
    realWorld:["Educational demos; rarely used in production due to O(n^2)."],
    prerequisites:["arrays"], sections:[
      {heading:"Idea", body:"On each pass, the largest remaining element 'bubbles' to the end. If a pass makes no swaps, the array is already sorted."}
    ],
    pseudocode:`repeat passes:\n  swapped = false\n  for i from 0 to n-2:\n    if a[i] > a[i+1]: swap; swapped=true\nuntil not swapped`,
    cppCode:`#include <iostream>
#include <vector>
using namespace std;
// Time: O(n^2) average/worst, O(n) best (already sorted). Space: O(1)
void bubbleSort(vector<int>& a) {
    int n = (int)a.size();
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) { swap(a[j], a[j + 1]); swapped = true; }
        }
        if (!swapped) break;
    }
}
int main(){ vector<int> a={5,1,4,2,8}; bubbleSort(a); for(int v:a) cout<<v<<" "; }`,
    timeComplexity:"Best O(n), Average/Worst O(n^2).", spaceComplexity:"O(1).",
    commonMistakes:["Forgetting the early-exit optimization.","Wrong inner loop bound."],
    interviewTips:["Mention it's stable and in-place but not efficient for large n."],
    relatedTopicSlugs:["selection-sort","insertion-sort"], problemIds:["sort-an-array"], visualizerSlug:"bubble-sort" },
  { id:"selection-sort", slug:"selection-sort", title:"Selection Sort", stageId:"sorting-searching", order:2,
    summary:"Select the minimum element and place it at the front, repeatedly.",
    whyItMatters:"Shows a clear selection pattern and minimal swaps.",
    realWorld:["Useful when writes/swaps are very expensive (few swaps)."],
    prerequisites:["arrays"], sections:[{heading:"Idea", body:"For each position i, find the smallest element in i..n-1 and swap it into i."}],
    pseudocode:`for i from 0 to n-1:\n  minIdx = i\n  for j from i+1 to n-1: if a[j] < a[minIdx]: minIdx=j\n  swap(a[i], a[minIdx])`,
    cppCode:`#include <iostream>
#include <vector>
using namespace std;
// Time: O(n^2) always. Space: O(1)
void selectionSort(vector<int>& a){
    int n=a.size();
    for(int i=0;i<n;i++){int minIdx=i; for(int j=i+1;j<n;j++) if(a[j]<a[minIdx]) minIdx=j; swap(a[i],a[minIdx]);}
}
int main(){vector<int>a={64,25,12,22,11}; selectionSort(a); for(int v:a) cout<<v<<" ";}`,
    timeComplexity:"O(n^2) in all cases.", spaceComplexity:"O(1).",
    commonMistakes:["Assuming it becomes O(n) when nearly sorted (it doesn't)."],
    interviewTips:["Not stable by default; mention swap count is O(n)."],
    relatedTopicSlugs:["bubble-sort","insertion-sort"], problemIds:["sort-an-array"], visualizerSlug:"selection-sort" },
  { id:"insertion-sort", slug:"insertion-sort", title:"Insertion Sort", stageId:"sorting-searching", order:3,
    summary:"Build a sorted prefix by inserting each new element into its correct place.",
    whyItMatters:"Great for small or nearly-sorted data; used inside hybrid sorts.",
    realWorld:["Sorting a small hand of cards.","TimSort uses insertion sort for small runs."],
    prerequisites:["arrays"], sections:[{heading:"Idea", body:"Take the next element and shift larger elements right until the right spot is found."}],
    pseudocode:`for i from 1 to n-1:\n  key=a[i]; j=i-1\n  while j>=0 and a[j]>key: a[j+1]=a[j]; j--\n  a[j+1]=key`,
    cppCode:`#include <iostream>
#include <vector>
using namespace std;
// Time: O(n^2) worst, O(n) best. Space: O(1)
void insertionSort(vector<int>& a){
    for(int i=1;i<(int)a.size();i++){int key=a[i], j=i-1; while(j>=0 && a[j]>key){a[j+1]=a[j]; j--;} a[j+1]=key;}
}
int main(){vector<int>a={9,5,1,4,3}; insertionSort(a); for(int v:a) cout<<v<<" ";}`,
    timeComplexity:"Best O(n), Worst O(n^2).", spaceComplexity:"O(1).",
    commonMistakes:["Using the wrong boundary for j.","Overwriting key before shifting."],
    interviewTips:["Stable and in-place; good for nearly sorted arrays."],
    relatedTopicSlugs:["bubble-sort","merge-sort"], problemIds:["sort-an-array"], visualizerSlug:"insertion-sort" },
  { id:"merge-sort", slug:"merge-sort", title:"Merge Sort", stageId:"sorting-searching", order:4,
    summary:"Divide the array, sort halves recursively, then merge sorted halves.",
    whyItMatters:"Guarantees O(n log n) and is stable; foundational divide-and-conquer algorithm.",
    realWorld:["Sorting linked lists.","External sorting of large files.","Stable sort needs."],
    prerequisites:["recursion","arrays"], sections:[{heading:"Idea", body:"Split until size 1 (already sorted). Merge two sorted halves by repeatedly taking the smaller front element."}],
    pseudocode:`mergeSort(a):\n  if size<=1 return\n  split into left,right\n  mergeSort(left); mergeSort(right)\n  merge left and right`,
    cppCode:`#include <iostream>
#include <vector>
using namespace std;
void merge(vector<int>& a,int l,int m,int r){
    vector<int> left(a.begin()+l,a.begin()+m+1), right(a.begin()+m+1,a.begin()+r+1);
    int i=0,j=0,k=l;
    while(i<(int)left.size()&&j<(int)right.size()) a[k++]= (left[i]<=right[j]? left[i++]:right[j++]);
    while(i<(int)left.size()) a[k++]=left[i++]; while(j<(int)right.size()) a[k++]=right[j++];
}
void mergeSort(vector<int>& a,int l,int r){ if(l>=r) return; int m=l+(r-l)/2; mergeSort(a,l,m); mergeSort(a,m+1,r); merge(a,l,m,r); }
int main(){vector<int>a={38,27,43,3,9,82,10}; mergeSort(a,0,(int)a.size()-1); for(int v:a) cout<<v<<" ";}`,
    timeComplexity:"O(n log n) in all cases.", spaceComplexity:"O(n) extra for merging (plus recursion stack O(log n)).",
    commonMistakes:["Off-by-one in mid/split.","Not copying remaining elements after one side ends."],
    interviewTips:["Preferred for linked lists and when stability matters."],
    relatedTopicSlugs:["quick-sort","recursion"], problemIds:["sort-an-array","merge-k-sorted-lists"], visualizerSlug:"merge-sort" },
  { id:"quick-sort", slug:"quick-sort", title:"Quick Sort", stageId:"sorting-searching", order:5,
    summary:"Partition around a pivot so smaller elements go left and larger go right, then recurse.",
    whyItMatters:"Very fast in practice with good pivot choices; common in standard libraries (variants).",
    realWorld:["General-purpose in-memory sorting (introsort variants)."],
    prerequisites:["recursion","arrays"], sections:[{heading:"Idea", body:"Pick a pivot, partition array into < pivot and >= pivot, then sort partitions. Performance depends on pivot quality."}],
    pseudocode:`quickSort(a,lo,hi):\n  if lo>=hi return\n  p = partition(a,lo,hi)\n  quickSort(a,lo,p-1); quickSort(a,p+1,hi)`,
    cppCode:`#include <iostream>
#include <vector>
using namespace std;
int partitionArr(vector<int>& a,int lo,int hi){int pivot=a[hi]; int i=lo; for(int j=lo;j<hi;j++){ if(a[j]<=pivot){swap(a[i],a[j]); i++;}} swap(a[i],a[hi]); return i;}
void quickSort(vector<int>& a,int lo,int hi){ if(lo>=hi) return; int p=partitionArr(a,lo,hi); quickSort(a,lo,p-1); quickSort(a,p+1,hi); }
int main(){vector<int>a={10,7,8,9,1,5}; quickSort(a,0,(int)a.size()-1); for(int v:a) cout<<v<<" ";}`,
    timeComplexity:"Average O(n log n), Worst O(n^2) (bad pivots).", spaceComplexity:"O(log n) average recursion stack.",
    commonMistakes:["Worst case on already sorted input with naive pivot.","Not handling duplicates carefully in some partition schemes."],
    interviewTips:["Mention random pivot or median-of-three to avoid worst case."],
    relatedTopicSlugs:["merge-sort","heap-sort"], problemIds:["sort-an-array","kth-largest-element-in-an-array"], visualizerSlug:"quick-sort" },
  { id:"heap-sort", slug:"heap-sort", title:"Heap Sort", stageId:"sorting-searching", order:6,
    summary:"Build a max-heap, then repeatedly extract the maximum to sort.",
    whyItMatters:"Gives O(n log n) worst-case with O(1) extra space and introduces heap operations.",
    realWorld:["Systems needing guaranteed O(n log n) with low memory overhead."],
    prerequisites:["heaps"], sections:[{heading:"Idea", body:"Heapify array into a max-heap. Swap root (max) with end, shrink heap, heapify down. Repeat."}],
    pseudocode:`buildMaxHeap(a)\nfor end from n-1 down to 1:\n  swap(a[0],a[end])\n  heapifyDown(a,0,end)`,
    cppCode:`#include <iostream>
#include <vector>
using namespace std;
void heapifyDown(vector<int>& a,int n,int i){int largest=i,l=2*i+1,r=2*i+2; if(l<n&&a[l]>a[largest]) largest=l; if(r<n&&a[r]>a[largest]) largest=r; if(largest!=i){swap(a[i],a[largest]); heapifyDown(a,n,largest);} }
void heapSort(vector<int>& a){int n=a.size(); for(int i=n/2-1;i>=0;i--) heapifyDown(a,n,i); for(int i=n-1;i>0;i--){swap(a[0],a[i]); heapifyDown(a,i,0);} }
int main(){vector<int>a={12,11,13,5,6,7}; heapSort(a); for(int v:a) cout<<v<<" ";}`,
    timeComplexity:"O(n log n).", spaceComplexity:"O(1) extra (iterative heapify gives true in-place).",
    commonMistakes:["Heapify bounds off by one.","Forgetting to build heap before sorting."],
    interviewTips:["Not stable; good when worst-case guarantee matters."],
    relatedTopicSlugs:["heaps","merge-sort"], problemIds:["sort-an-array"], visualizerSlug:"heap-sort" },
  { id:"counting-sort", slug:"counting-sort", title:"Counting Sort", stageId:"sorting-searching", order:7,
    summary:"Count occurrences of each value, then reconstruct the sorted output.",
    whyItMatters:"Beats comparison-sort lower bound when values are in a small integer range.",
    realWorld:["Sorting exam scores, ages, or small integer keys."],
    prerequisites:["arrays"], sections:[{heading:"Idea", body:"If values range from 0..k, count frequency of each value and output them in order. No comparisons between elements."}],
    pseudocode:`count values in freq array\nfor v from 0..k: output v freq[v] times`,
    cppCode:`#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;
// Time: O(n + k) Space: O(k)
vector<int> countingSort(const vector<int>& a){
    if(a.empty()) return {};
    int maxVal=*max_element(a.begin(),a.end());
    vector<int> count(maxVal+1,0), out;
    for(int v:a) if(v>=0) count[v]++;
    for(int v=0; v<=maxVal; v++) for(int c=0;c<count[v];c++) out.push_back(v);
    return out;
}
int main(){for(int v:countingSort({4,2,2,8,3,3,1})) cout<<v<<" ";}`,
    timeComplexity:"O(n + k) where k is value range.", spaceComplexity:"O(k).",
    commonMistakes:["Using it when range k is huge.","Forgetting negative numbers need offset."],
    interviewTips:["Know the comparison-sort lower bound O(n log n) and why counting sort can be faster."],
    relatedTopicSlugs:["arrays","heap-sort"], problemIds:["sort-colors"] },
  { id:"binary-search-variations", slug:"binary-search-variations", title:"Binary Search Variations", stageId:"sorting-searching", order:8,
    summary:"Adapt binary search to find boundaries, first/last positions, and answers over monotonic functions.",
    whyItMatters:"Most real interview binary-search problems are boundary/answer-space problems, not plain lookup.",
    realWorld:["First bad version in releases.","Minimum capacity to ship packages.","Lower/upper bound in sorted data."],
    prerequisites:["binary-search"], sections:[{heading:"Patterns", body:"Lower bound: first index with value >= target. Upper bound: first index with value > target. Answer-space: binary search on a numeric answer where feasibility is monotonic."}],
    pseudocode:`// lower bound\nlo=0; hi=n\nwhile lo<hi:\n  mid=(lo+hi)/2\n  if a[mid] < target: lo=mid+1 else hi=mid\nreturn lo`,
    cppCode:`#include <iostream>
#include <vector>
using namespace std;
// Lower bound: first index >= target. Time: O(log n) Space: O(1)
int lowerBound(const vector<int>& a,int target){
    int lo=0, hi=(int)a.size();
    while(lo<hi){int mid=lo+(hi-lo)/2; if(a[mid]<target) lo=mid+1; else hi=mid;}
    return lo;
}
int main(){vector<int>a={1,2,4,4,4,7}; cout<<lowerBound(a,4)<<endl; // 2
    return 0; }`,
    timeComplexity:"O(log n).", spaceComplexity:"O(1).",
    commonMistakes:["Mixing inclusive/exclusive bounds inconsistently.","Wrong return when target not found."],
    interviewTips:["Define the invariant: 'lo is always <= answer, hi is always >= answer'."],
    relatedTopicSlugs:["binary-search"], problemIds:["search-insert-position","find-first-and-last-position-of-element-in-sorted-array"] , visualizerSlug:"binary-search"},
];
