---
title: Top K Frequent Elements
summary: Count, then keep only the k best in a small heap
tags: heap, hash map, bucket sort
problem: DSA-15-02-11
added: 2026-12-27
updated: 2026-12-27
---

![Top K Frequent Elements: Count, then keep only the k best in a small heap](images/top-k-frequent-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Min heap of size k.
- **Remember:** the weakest of the best sits on top and leaves first.
- **Cost:** O(n log k) time, O(n) space.

## Problem

Return the `k` values that appear most often, in any order. The answer is unique.

```text
nums = [1, 1, 1, 2, 2, 3], k = 2
output = [1, 2]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Count and sort all | O(n log n) | O(n) |
| Count and a heap of size k | O(n log k) | O(n) |
| Buckets by count | O(n) | O(n) |

Steps for the best way:

1. Count every value with a map.
2. Put (count, value) into a min heap.
3. More than k in the heap: remove the smallest count.
4. What is left is the answer.

## Dry run

Counts 1:3, 2:2, 3:1 and k = 2

| Add | Heap, smallest first | Removed |
|---|---|---|
| 1, count 3 | 3 | none |
| 2, count 2 | 2, 3 | none |
| 3, count 1 | 1, 2, 3 | count 1, value 3 |

## Code

```java
class Solution {
    public int[] topKFrequent(int[] nums, int k) {
        Map<Integer, Integer> count = new HashMap<>();
        for (int number : nums) count.merge(number, 1, Integer::sum);
        PriorityQueue<Integer> heap = new PriorityQueue<>((a, b) -> count.get(a) - count.get(b));
        for (int value : count.keySet()) {
            heap.add(value);
            if (heap.size() > k) heap.poll();
        }
        int[] out = new int[k];
        for (int i = 0; i < k; i++) out[i] = heap.poll();
        return out;
    }
}
```

```python
from collections import Counter
import heapq


class Solution:
    def topKFrequent(self, nums, k):
        heap = []
        for value, count in Counter(nums).items():
            heapq.heappush(heap, (count, value))
            if len(heap) > k:
                heapq.heappop(heap)
        return [value for _, value in heap]
```

## O(n) with buckets

A value can appear at most n times. Make n + 1 lists, put each value into the list for its count, and read the lists from the end until you have k values. No sorting is needed.

## Mistakes to avoid

- A max heap with all values: it works, but holds more than k.
- Comparing values instead of counts in the heap.

## Test yourself

### Q: Why a min heap when we want the largest counts?

The top is the one to throw out. With a min heap that is the smallest count, found in O(1).

### Q: When is the bucket way better?

When k is close to the number of different values, because its time does not depend on k.
