export interface Question {
  id: string;
  title: string;
  difficulty?: 'easy' | 'medium' | 'hard';
  links: string[];
}

export interface Pattern {
  id: string;
  name: string;
  questions: Question[];
}

export const dsaData: Pattern[] = [
  {
    id: 'two-pointers',
    name: '1. Pattern: Two Pointers',
    questions: [
      { id: 'tp-1', title: 'Pair with Target Sum', difficulty: 'easy', links: ['https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/description/'] },
      { id: 'tp-2', title: 'Rearrange 0 and 1', difficulty: 'easy', links: ['https://www.geeksforgeeks.org/problems/segregate-0s-and-1s5106/1'] },
      { id: 'tp-3', title: 'Remove Duplicates', difficulty: 'easy', links: ['https://leetcode.com/problems/remove-duplicates-from-sorted-list/', 'https://leetcode.com/problems/remove-duplicates-from-sorted-array/description/', 'https://leetcode.com/problems/remove-duplicates-from-sorted-array-ii/'] },
      { id: 'tp-4', title: 'Squaring a Sorted Array', difficulty: 'easy', links: ['https://leetcode.com/problems/squares-of-a-sorted-array/'] },
      { id: 'tp-5', title: 'Triplet Sum to Zero', difficulty: 'medium', links: ['https://leetcode.com/problems/3sum/'] },
      { id: 'tp-6', title: 'Triplet Sum Close to Target', difficulty: 'medium', links: ['https://leetcode.com/problems/3sum-closest/'] },
      { id: 'tp-7', title: 'Triplets with Smaller Sum', difficulty: 'medium', links: ['https://www.geeksforgeeks.org/problems/count-triplets-with-sum-smaller-than-x5549/1'] },
      { id: 'tp-8', title: 'Subarrays with Product Less than a Target', difficulty: 'medium', links: ['https://leetcode.com/problems/subarray-product-less-than-k/'] },
      { id: 'tp-9', title: 'Dutch National Flag Problem', difficulty: 'medium', links: ['https://leetcode.com/problems/sort-colors/description/'] },
      { id: 'tp-10', title: 'Problem Challenge 1: Quadruple Sum to Target', difficulty: 'medium', links: ['https://leetcode.com/problems/4sum/'] },
      { id: 'tp-11', title: 'Problem Challenge 2: Comparing Strings containing Backspaces', difficulty: 'medium', links: ['https://leetcode.com/problems/backspace-string-compare/'] },
      { id: 'tp-12', title: 'Problem Challenge 3: Minimum Window Sort', difficulty: 'medium', links: ['https://leetcode.com/problems/shortest-unsorted-continuous-subarray/', 'https://www.ideserve.co.in/learn/minimum-length-subarray-sorting-which-results-in-sorted-array'] }
    ]
  },
  {
    id: 'fast-slow-pointers',
    name: '2. Pattern: Fast & Slow pointers',
    questions: [
      { id: 'fsp-1', title: 'LinkedList Cycle', difficulty: 'easy', links: ['https://leetcode.com/problems/linked-list-cycle/'] },
      { id: 'fsp-2', title: 'Start of LinkedList Cycle', difficulty: 'medium', links: ['https://leetcode.com/problems/linked-list-cycle-ii/'] },
      { id: 'fsp-3', title: 'Happy Number', difficulty: 'medium', links: ['https://leetcode.com/problems/happy-number/'] },
      { id: 'fsp-4', title: 'FIND DUPLICATE NUMBER', difficulty: 'medium', links: ['https://leetcode.com/problems/find-the-duplicate-number/description/'] },
      { id: 'fsp-5', title: 'Middle of the LinkedList', difficulty: 'easy', links: ['https://leetcode.com/problems/middle-of-the-linked-list/'] },
      { id: 'fsp-6', title: 'Problem Challenge 1: Palindrome LinkedList', difficulty: 'medium', links: ['https://leetcode.com/problems/palindrome-linked-list/'] },
      { id: 'fsp-7', title: 'Problem Challenge 2: Rearrange a LinkedList', difficulty: 'medium', links: ['https://leetcode.com/problems/reorder-list/'] },
      { id: 'fsp-8', title: 'Problem Challenge 3: Cycle in a Circular Array', difficulty: 'hard', links: ['https://leetcode.com/problems/circular-array-loop/'] }
    ]
  },
  {
    id: 'sliding-window',
    name: '3. Pattern: Sliding Window',
    questions: [
      { id: 'sw-1', title: 'Maximum Sum Subarray of Size K', difficulty: 'easy', links: ['https://www.geeksforgeeks.org/problems/max-sum-subarray-of-size-k5313/1'] },
      { id: 'sw-2', title: 'Smallest Subarray with a given sum', difficulty: 'easy', links: ['https://leetcode.com/problems/minimum-size-subarray-sum/'] },
      { id: 'sw-3', title: 'Longest Substring with K Distinct Characters', difficulty: 'medium', links: ['https://www.geeksforgeeks.org/problems/longest-k-unique-characters-substring0853/1'] },
      { id: 'sw-4', title: 'Fruits into Baskets', difficulty: 'medium', links: ['https://leetcode.com/problems/fruit-into-baskets/'] },
      { id: 'sw-5', title: 'No-repeat Substring', difficulty: 'hard', links: ['https://leetcode.com/problems/longest-substring-without-repeating-characters/'] },
      { id: 'sw-6', title: 'Longest Substring with Same Letters after Replacement', difficulty: 'hard', links: ['https://leetcode.com/problems/longest-repeating-character-replacement/'] },
      { id: 'sw-7', title: 'Longest Subarray with Ones after Replacement', difficulty: 'hard', links: ['https://leetcode.com/problems/max-consecutive-ones-iii/'] },
      { id: 'sw-8', title: 'Minimum window substring', difficulty: 'hard', links: ['https://leetcode.com/problems/minimum-window-substring/description/'] },
      { id: 'sw-9', title: 'Problem Challenge 1: Permutation in a String', difficulty: 'hard', links: ['https://leetcode.com/problems/permutation-in-string/'] },
      { id: 'sw-10', title: 'Problem Challenge 2: String Anagrams', difficulty: 'hard', links: ['https://leetcode.com/problems/find-all-anagrams-in-a-string/'] },
      { id: 'sw-11', title: 'Problem Challenge 4: Words Concatenation', difficulty: 'hard', links: ['https://leetcode.com/problems/substring-with-concatenation-of-all-words/'] }
    ]
  },
  {
    id: 'kadane',
    name: 'Pattern: Kadane pattern',
    questions: [
      { id: 'kd-1', title: 'Maximum subarray sum', links: ['https://leetcode.com/problems/maximum-subarray/'] },
      { id: 'kd-2', title: 'Minimum Subarray Sum', links: ['https://www.geeksforgeeks.org/problems/smallest-sum-contiguous-subarray/1'] },
      { id: 'kd-3', title: 'Maximum product subarray', links: ['https://leetcode.com/problems/maximum-product-subarray/'] },
      { id: 'kd-4', title: 'Maximum subarray sum with one deletion', links: ['https://leetcode.com/problems/maximum-subarray-sum-with-one-deletion/description/'] },
      { id: 'kd-5', title: 'Maximum absolute sum of any subarray', links: ['https://leetcode.com/problems/maximum-absolute-sum-of-any-subarray/'] },
      { id: 'kd-6', title: 'Maximum sum in circular array variant', links: ['https://leetcode.com/problems/maximum-sum-circular-subarray/'] }
    ]
  },
  {
    id: 'prefix-sum',
    name: 'PATTERN: PREFIX SUM',
    questions: [
      { id: 'ps-1', title: 'Subarray Sum Equals K', difficulty: 'easy', links: ['https://leetcode.com/problems/subarray-sum-equals-k/description/'] },
      { id: 'ps-2', title: 'Find Pivot Index', difficulty: 'easy', links: ['https://leetcode.com/problems/find-pivot-index/description/'] },
      { id: 'ps-3', title: 'Subarray Sums Divisible By K', difficulty: 'medium', links: ['https://leetcode.com/problems/subarray-sums-divisible-by-k/description/'] },
      { id: 'ps-4', title: 'Contiguous array', difficulty: 'medium', links: ['https://leetcode.com/problems/contiguous-array/description/'] },
      { id: 'ps-5', title: 'Problem challenge: Shortest Subarray With Sum at Least K', difficulty: 'hard', links: ['https://leetcode.com/problems/shortest-subarray-with-sum-at-least-k/description/'] },
      { id: 'ps-6', title: 'Problem challenge: Count Range Sum', difficulty: 'hard', links: ['https://leetcode.com/problems/count-of-range-sum/description/'] }
    ]
  },
  {
    id: 'merge-intervals',
    name: '4. Pattern: Merge Intervals',
    questions: [
      { id: 'mi-1', title: 'Merge Intervals', difficulty: 'medium', links: ['https://leetcode.com/problems/merge-intervals/description/'] },
      { id: 'mi-2', title: 'Insert Interval', difficulty: 'medium', links: ['https://leetcode.com/problems/insert-interval/'] },
      { id: 'mi-3', title: 'Intervals Intersection', difficulty: 'medium', links: ['https://leetcode.com/problems/interval-list-intersections/description/'] },
      { id: 'mi-4', title: 'Overlapping Intervals', links: ['https://www.geeksforgeeks.org/check-if-any-two-intervals-overlap-among-a-given-set-of-intervals/'] },
      { id: 'mi-5', title: 'Problem Challenge 1: Minimum Meeting Rooms', difficulty: 'hard', links: ['https://www.geeksforgeeks.org/problems/attend-all-meetings-ii/1'] },
      { id: 'mi-6', title: 'Problem Challenge 2: Maximum CPU Load', difficulty: 'hard', links: ['https://www.geeksforgeeks.org/maximum-cpu-load-from-the-given-list-of-jobs/'] },
      { id: 'mi-7', title: 'Problem Challenge 3: Employee Free Time', difficulty: 'hard', links: ['https://www.codertrain.co/employee-free-time'] }
    ]
  },
  {
    id: 'in-place-reversal',
    name: '6. Pattern: In-place Reversal of a LinkedList',
    questions: [
      { id: 'iprl-1', title: 'Reverse a LinkedList', difficulty: 'easy', links: ['https://leetcode.com/problems/reverse-linked-list/'] },
      { id: 'iprl-2', title: 'Reverse a Sub-list', difficulty: 'medium', links: ['https://leetcode.com/problems/reverse-linked-list-ii/'] },
      { id: 'iprl-3', title: 'Reverse List in Pairs', difficulty: 'medium', links: ['https://leetcode.com/problems/swap-nodes-in-pairs/description/'] },
      { id: 'iprl-4', title: 'Reverse every K-element Sub-list', difficulty: 'hard', links: ['https://leetcode.com/problems/reverse-nodes-in-k-group/'] },
      { id: 'iprl-5', title: 'Problem Challenge 1: Reverse nodes in EVEN Length Groups', difficulty: 'hard', links: ['https://leetcode.com/problems/reverse-nodes-in-even-length-groups/description/'] },
      { id: 'iprl-6', title: 'Problem Challenge 2: Rotate a LinkedList', difficulty: 'medium', links: ['https://leetcode.com/problems/rotate-list/'] }
    ]
  },
  {
    id: 'stack',
    name: '7. Pattern: Stack',
    questions: [
      { id: 'stk-1', title: 'remove adjacent duplicates', links: ['https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string/description/'] },
      { id: 'stk-2', title: 'Balanced Parentheses', links: ['https://leetcode.com/problems/valid-parentheses/description/'] },
      { id: 'stk-3', title: 'Reverse a String', links: [] },
      { id: 'stk-4', title: 'Next Greater Element', difficulty: 'easy', links: ['https://leetcode.com/problems/next-greater-element-ii/description/'] },
      { id: 'stk-5', title: 'Daily Temperatures', difficulty: 'easy', links: ['https://leetcode.com/problems/daily-temperatures/'] },
      { id: 'stk-6', title: 'Remove Nodes From Linked List', difficulty: 'easy', links: ['https://leetcode.com/problems/remove-nodes-from-linked-list/'] },
      { id: 'stk-7', title: 'Remove All Adjacent Duplicates in String II', difficulty: 'medium', links: ['https://leetcode.com/problems/remove-all-adjacent-duplicates-in-string-ii/'] },
      { id: 'stk-8', title: 'Simplify Path', links: ['https://leetcode.com/problems/simplify-path/'] },
      { id: 'stk-9', title: 'Remove K Digits', difficulty: 'hard', links: ['https://leetcode.com/problems/remove-k-digits/'] }
    ]
  },
  {
    id: 'hash-maps',
    name: '9. Pattern: Hash Maps',
    questions: [
      { id: 'hm-1', title: 'First Non-repeating Character', difficulty: 'easy', links: ['https://leetcode.com/problems/first-unique-character-in-a-string/'] },
      { id: 'hm-2', title: 'Maximum Number of Balloons', difficulty: 'easy', links: ['https://leetcode.com/problems/maximum-number-of-balloons/'] },
      { id: 'hm-3', title: 'Longest Palindrome', difficulty: 'easy', links: ['https://leetcode.com/problems/longest-palindrome/'] },
      { id: 'hm-4', title: 'Ransom Note', difficulty: 'easy', links: ['https://leetcode.com/problems/ransom-note/'] }
    ]
  },
  {
    id: 'binary-search',
    name: '10. Pattern: Binary Search',
    questions: [
      { id: 'bs-1', title: 'Binary search basic', links: ['https://leetcode.com/problems/binary-search/'] },
      { id: 'bs-2', title: 'Upper Bound/ Ceiling', links: ['https://www.geeksforgeeks.org/problems/ceil-in-a-sorted-array/1'] },
      { id: 'bs-3', title: 'First and Last position', links: ['https://leetcode.com/problems/find-first-and-last-position-of-element-in-sorted-array/'] },
      { id: 'bs-4', title: 'Count number of occurences', links: ['https://www.geeksforgeeks.org/problems/number-of-occurrence2259/1'] },
      { id: 'bs-5', title: 'Search in infinite Sorted array', links: ['https://www.geeksforgeeks.org/find-position-element-sorted-array-infinite-numbers/'] },
      { id: 'bs-6', title: 'Peak index in Mountain', links: ['https://leetcode.com/problems/peak-index-in-a-mountain-array/'] },
      { id: 'bs-7', title: 'Find peak in mountain range', links: ['https://leetcode.com/problems/find-peak-element/'] },
      { id: 'bs-8', title: 'Find minimum in rotated sorted array', links: ['https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/'] },
      { id: 'bs-9', title: 'Find number of rotations to sorted array', links: ['https://www.geeksforgeeks.org/problems/rotation4723/1'] },
      { id: 'bs-10', title: 'Search in rotated sorted array', links: ['https://leetcode.com/problems/search-in-rotated-sorted-array/description/'] },
      { id: 'bs-11', title: 'KOKO eating BANANAS', links: ['https://leetcode.com/problems/koko-eating-bananas/'] },
      { id: 'bs-12', title: 'Min num of days to make m bouquets', links: ['https://leetcode.com/problems/minimum-number-of-days-to-make-m-bouquets/'] },
      { id: 'bs-13', title: 'Aggresive cows', links: ['https://www.geeksforgeeks.org/problems/aggressive-cows/1'] },
      { id: 'bs-14', title: 'H index 2', links: ['https://leetcode.com/problems/h-index-ii/description/'] },
      { id: 'bs-15', title: 'Max candies to k children', links: ['https://leetcode.com/problems/maximum-candies-allocated-to-k-children/description/'] },
      { id: 'bs-16', title: 'Capacity to ship packages in d days', links: ['https://leetcode.com/problems/capacity-to-ship-packages-within-d-days/description/'] },
      { id: 'bs-17', title: 'Book Allocation Problem', links: ['https://www.geeksforgeeks.org/problems/allocate-minimum-number-of-pages0937/1'] },
      { id: 'bs-18', title: 'Split largest arrray', links: ['https://leetcode.com/problems/split-array-largest-sum/description/'] },
      { id: 'bs-19', title: 'Search 2 D matrix', links: ['https://leetcode.com/problems/search-a-2d-matrix/'] },
      { id: 'bs-20', title: 'Search 2D matrix', difficulty: 'hard', links: ['https://leetcode.com/problems/search-a-2d-matrix-ii/description/'] },
      { id: 'bs-21', title: 'kth smallest in sorted matrix', links: ['https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/description/'] },
      { id: 'bs-22', title: 'kth smallest in multiplication matrix', links: ['https://leetcode.com/problems/kth-smallest-number-in-multiplication-table/description/'] },
      { id: 'bs-23', title: 'median of 2 sorted arrays', links: ['https://leetcode.com/problems/median-of-two-sorted-arrays/'] }
    ]
  },
  {
    id: 'heap-pattern',
    name: 'HEAP PATTERN',
    questions: [
      { id: 'hp-1', title: 'Kth smallest', links: ['https://www.geeksforgeeks.org/problems/kth-smallest-element5635/1'] },
      { id: 'hp-2', title: 'Kth largest', links: ['https://leetcode.com/problems/kth-largest-element-in-an-array/description/'] },
      { id: 'hp-3', title: 'TOP K frequent Elements', links: ['https://leetcode.com/problems/top-k-frequent-elements/description/'] },
      { id: 'hp-4', title: 'Top K frequent Words', links: ['https://leetcode.com/problems/top-k-frequent-words/description/'] },
      { id: 'hp-5', title: 'K closest points to origin', links: ['https://leetcode.com/problems/k-closest-points-to-origin/description/'] },
      { id: 'hp-6', title: 'Find K closest elements', links: ['https://leetcode.com/problems/find-k-closest-elements/description/'] },
      { id: 'hp-7', title: 'Kth weakest row in Matrix', links: ['https://leetcode.com/problems/the-k-weakest-rows-in-a-matrix/description/'] },
      { id: 'hp-8', title: 'Merge K Sorted Arrays', links: ['https://www.geeksforgeeks.org/problems/merge-k-sorted-arrays/1'] },
      { id: 'hp-9', title: 'Kth Smallest in Sorted Matrix', links: ['https://leetcode.com/problems/kth-smallest-element-in-a-sorted-matrix/description/'] }
    ]
  },
  {
    id: 'greedy-heap',
    name: 'GREEDY+heap',
    questions: [
      { id: 'gh-1', title: 'LAST STONE WEIGHT', links: ['https://leetcode.com/problems/last-stone-weight/description/'] },
      { id: 'gh-2', title: 'CPU Task Scheduler', links: ['https://leetcode.com/problems/task-scheduler/description/'] },
      { id: 'gh-3', title: 'Reorganize String', links: ['https://leetcode.com/problems/reorganize-string/'] },
      { id: 'gh-4', title: 'Min number of refueling stops', links: ['https://leetcode.com/problems/minimum-number-of-refueling-stops/description/'] },
      { id: 'gh-5', title: 'IPO', links: ['https://leetcode.com/problems/ipo/description/'] },
      { id: 'gh-6', title: 'Course Scheduler 3', links: ['https://leetcode.com/problems/course-schedule-iii/description/'] }
    ]
  },
  {
    id: 'two-heaps',
    name: '2 heaps',
    questions: [
      { id: 'th-1', title: 'Find median in data stream', links: ['https://leetcode.com/problems/find-median-from-data-stream/description/'] },
      { id: 'th-2', title: 'Sliding Window Median', difficulty: 'hard', links: ['https://leetcode.com/problems/sliding-window-median/description/'] }
    ]
  },
  {
    id: 'recursion-backtracking',
    name: 'Recursion and Backtracking Pattern',
    questions: [
      { id: 'rb-1', title: 'Fibonnaci', links: ['https://leetcode.com/problems/fibonacci-number/description/', 'https://www.youtube.com/watch?v=j4wjZqzhMqc&t'] },
      { id: 'rb-2', title: 'Check if string is Pallindrome', links: ['https://www.geeksforgeeks.org/problems/palindrome-string0817/1', 'https://www.youtube.com/watch?v=j4wjZqzhMqc&t'] },
      { id: 'rb-3', title: 'Check if Array is Sorted', links: ['https://www.geeksforgeeks.org/problems/check-if-an-array-is-sorted0701/1', 'https://www.youtube.com/watch?v=-gC-QEdpvO4'] },
      { id: 'rb-4', title: 'Sum of digits of a number', links: ['https://www.geeksforgeeks.org/problems/sum-of-digits1742/1', 'https://www.youtube.com/watch?v=-gC-QEdpvO4'] },
      { id: 'rb-5', title: 'Remove occurences of a character in string', links: ['https://www.geeksforgeeks.org/problems/remove-all-occurrences-of-a-character-in-a-string/1', 'https://www.youtube.com/watch?v=-gC-QEdpvO4'] },
      { id: 'rb-6', title: 'Generate parenthesis', links: ['https://leetcode.com/problems/generate-parentheses/description/'] },
      { id: 'rb-7', title: 'Letter Combinations of phone number', links: ['https://leetcode.com/problems/letter-combinations-of-a-phone-number/description/', 'https://www.youtube.com/watch?v=IKfIT6uFOcs'] },
      { id: 'rb-8', title: 'Permutations', links: ['https://leetcode.com/problems/permutations/description/'] },
      { id: 'rb-9', title: 'Combination Sum', links: ['https://leetcode.com/problems/combination-sum/description/'] },
      { id: 'rb-10', title: 'Pallindrome partition', links: ['https://leetcode.com/problems/palindrome-partitioning/description/'] }
    ]
  },
  {
    id: 'tree-pattern',
    name: 'Tree Pattern',
    questions: [
      { id: 'tp-tr-1', title: 'Inorder', links: ['https://leetcode.com/problems/binary-tree-inorder-traversal/description/'] },
      { id: 'tp-tr-2', title: 'Preorder', links: ['https://leetcode.com/problems/binary-tree-preorder-traversal/description/'] },
      { id: 'tp-tr-3', title: 'Postorder', links: ['https://leetcode.com/problems/binary-tree-postorder-traversal/description/'] },
      { id: 'tp-tr-4', title: 'Level Order', links: ['https://leetcode.com/problems/binary-tree-level-order-traversal/description/'] },
      { id: 'tp-tr-5', title: 'ZigZag Order', links: ['https://leetcode.com/problems/binary-tree-zigzag-level-order-traversal/description/'] },
      { id: 'tp-tr-6', title: 'Level Order II', links: ['https://leetcode.com/problems/binary-tree-level-order-traversal-ii/description/'] },
      { id: 'tp-ms-1', title: 'Invert Tree', links: ['https://leetcode.com/problems/invert-binary-tree/description/'] },
      { id: 'tp-ms-2', title: 'Symmetric Tree', links: ['https://leetcode.com/problems/symmetric-tree/description/'] },
      { id: 'tp-ms-3', title: 'Same Tree', links: ['https://leetcode.com/problems/same-tree/description/'] },
      { id: 'tp-ms-4', title: 'Subtree of another TREE', links: ['https://leetcode.com/problems/subtree-of-another-tree/description/'] },
      { id: 'tp-ms-5', title: 'Flip Equivalent Tree', links: ['https://leetcode.com/problems/flip-equivalent-binary-trees/description/'] },
      { id: 'tp-s-1', title: 'LCA of Binary TREE', links: ['https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-tree/description/'] },
      { id: 'tp-s-2', title: 'Binary Search Tree', links: ['https://leetcode.com/problems/search-in-a-binary-search-tree/'] },
      { id: 'tp-s-3', title: 'LCA of BST', links: ['https://leetcode.com/problems/lowest-common-ancestor-of-a-binary-search-tree/description/'] },
      { id: 'tp-s-4', title: 'LCA of Deepest Leaves', links: ['https://leetcode.com/problems/lowest-common-ancestor-of-deepest-leaves/description/'] },
      { id: 'tp-s-5', title: 'Two Sum IV', links: ['https://leetcode.com/problems/two-sum-iv-input-is-a-bst/description/'] },
      { id: 'tp-s-6', title: 'Kth smallest element in BST', links: ['https://leetcode.com/problems/kth-smallest-element-in-a-bst/description/'] },
      { id: 'tp-v-1', title: 'Minimum Depth of Binary Tree', links: ['https://leetcode.com/problems/minimum-depth-of-binary-tree/description/'] },
      { id: 'tp-v-2', title: 'Maximum Depth of Binary Tree', links: ['https://leetcode.com/problems/maximum-depth-of-binary-tree/description/'] },
      { id: 'tp-v-3', title: 'Balanced Binary Tree', links: ['https://leetcode.com/problems/balanced-binary-tree/description/'] },
      { id: 'tp-v-4', title: 'Diameter of Binary Tree', links: ['https://leetcode.com/problems/diameter-of-binary-tree/description/'] },
      { id: 'tp-v-5', title: 'Check Completeness of Binary Tree', links: ['https://leetcode.com/problems/check-completeness-of-a-binary-tree/description/'] },
      { id: 'tp-v-6', title: 'Validate BST', links: ['https://leetcode.com/problems/validate-binary-search-tree/description/'] },
      { id: 'tp-v-7', title: 'Recover BST', links: ['https://leetcode.com/problems/recover-binary-search-tree/description/'] },
      { id: 'tp-ps-1', title: 'Path Sum', links: ['https://leetcode.com/problems/path-sum/description/'] },
      { id: 'tp-ps-2', title: 'Path Sum II', links: ['https://leetcode.com/problems/path-sum-ii/'] },
      { id: 'tp-ps-3', title: 'Sum of Root to Leaf', links: ['https://leetcode.com/problems/sum-root-to-leaf-numbers/description/'] },
      { id: 'tp-ps-4', title: 'Maximum Path Sum', links: ['https://leetcode.com/problems/binary-tree-maximum-path-sum/description/'] },
      { id: 'tp-c-1', title: 'Contruct tree from preorder and inorder', links: ['https://leetcode.com/problems/construct-binary-tree-from-preorder-and-inorder-traversal/description/'] },
      { id: 'tp-c-2', title: 'Contruct tree from postorder and inorder', links: ['https://leetcode.com/problems/construct-binary-tree-from-inorder-and-postorder-traversal/description/'] },
      { id: 'tp-c-3', title: 'Sorted Array to BST', links: ['https://leetcode.com/problems/convert-sorted-array-to-binary-search-tree/description/'] }
    ]
  },
  {
    id: 'graphs',
    name: 'GRAPHS',
    questions: [
      { id: 'gr-1', title: 'Construct Adjancency List from EDGES+Nodes', links: ['https://www.geeksforgeeks.org/problems/print-adjacency-list-1587115620/1'] },
      { id: 'gr-2', title: 'Graph DFS', links: ['https://www.geeksforgeeks.org/problems/depth-first-traversal-for-a-graph/1'] },
      { id: 'gr-3', title: 'GRAPH BFS', links: ['https://www.geeksforgeeks.org/problems/bfs-traversal-of-graph/1'] },
      { id: 'gr-4', title: 'Number of Islands', links: ['https://leetcode.com/problems/number-of-islands/description/'] },
      { id: 'gr-5', title: 'Number of Provinces', links: ['https://leetcode.com/problems/number-of-provinces/description/'] },
      { id: 'gr-6', title: 'Rotten Oranges', links: ['https://leetcode.com/problems/rotting-oranges/'] }
    ]
  }
];
