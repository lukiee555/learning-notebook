---
title: Sorting Algorithms Compared
summary: Which sort to pick, and how to sort without comparing
tags: sorting, counting sort, radix sort
after: DSA-02-01-05
added: 2026-12-27
updated: 2026-12-27
---

![Sorting Algorithms Compared: Which sort to pick, and how to sort without comparing](images/sorting-comparison-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Know the input, then choose.
- **Remember:** comparing alone can never beat O(n log n) in the worst case.
- **Cost:** counting sort O(n + k), radix sort O(d × (n + k)).

## What it is

Bubble, insertion, selection, merge, quick and heap sort all compare two numbers. Counting, bucket and radix sort do not: they use the value itself to find the place. **Stable** means that equal items keep their order. **In place** means almost no extra memory.

```text
counting sort: nums = [4, 2, 2, 8, 3]
result = [2, 2, 3, 4, 8]
```

## Sorting without comparing

- **Counting:** count each value, then write them out in order. For a small range of whole numbers.
- **Bucket:** spread the values over buckets and sort each one. For evenly spread values.
- **Radix:** stable counting sort by the last digit, then the one before, and so on.

## All in one table

| Sort | Average | Worst | Space | Stable |
|---|---|---|---|---|
| Bubble | n² | n² | 1 | yes |
| Insertion | n² | n² | 1 | yes |
| Selection | n² | n² | 1 | no |
| Merge | n log n | n log n | n | yes |
| Quick | n log n | n² | log n | no |
| Heap | n log n | n log n | 1 | no |

## When to use which

| Way | Time | Good for |
|---|---|---|
| Insertion | O(n²) | Short or almost sorted |
| Merge | O(n log n) | Stable, linked lists, files |
| Quick | O(n log n) average | General use in memory |
| Counting | O(n + k) | Range k is not much larger than n |

## Code

```java
class Solution {
    // Counting sort for numbers from 0 up to the largest value
    public int[] countingSort(int[] nums) {
        int max = 0;
        for (int number : nums) max = Math.max(max, number);
        int[] count = new int[max + 1];
        for (int number : nums) count[number]++;
        int place = 0;
        for (int value = 0; value <= max; value++) {
            while (count[value]-- > 0) nums[place++] = value;
        }
        return nums;
    }
}
```

```python
class Solution:
    # Counting sort for numbers from 0 up to the largest value
    def countingSort(self, nums):
        count = [0] * (max(nums, default=0) + 1)
        for number in nums:
            count[number] += 1
        return [value for value, times in enumerate(count) for _ in range(times)]
```

## Mistakes to avoid

- Counting sort for a few numbers with a huge range: the count array is mostly empty.
- An unstable sort inside radix sort: it destroys the order of the earlier digits.
- Counting sort with negative numbers without shifting them first.

## Test yourself

### Q: Why can no comparing sort beat n log n?

There are n! possible orders, and each comparison has two results. You need at least log2(n!) comparisons, which grows like n log n.

### Q: Why does radix sort start with the last digit?

Each stable pass keeps the order of the passes before, so the most important digit decides last.
