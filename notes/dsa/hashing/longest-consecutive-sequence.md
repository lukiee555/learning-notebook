---
title: Longest Consecutive Sequence
summary: Start counting only where a run begins
tags: array, hash set
problem: DSA-04-02-01
added: 2026-12-27
updated: 2026-12-27
---

![Longest Consecutive Sequence: Start counting only where a run begins](images/longest-consecutive-sequence-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Set lookup from the start of each run.
- **Remember:** a run starts at x only when x - 1 is missing.
- **Cost:** O(n) time on average, O(n) space.

## Problem

Return the length of the longest run of numbers that follow each other, such as 1, 2, 3, 4. They may stand anywhere in the array.

```text
nums = [100, 4, 200, 1, 3, 2]
output = 4, from 1, 2, 3, 4
```

## Approach

| Way | Time | Space |
|---|---|---|
| Search the next number again and again | O(n²) or worse | O(1) |
| Sort and scan | O(n log n) | O(1) extra |
| Hash set | O(n) average | O(n) |

Steps for the best way:

1. Put all numbers in a set.
2. Go through the set.
3. If x - 1 is there, x is not a start: skip it.
4. Otherwise count x + 1, x + 2 and so on while they exist.
5. Keep the longest count.

## Dry run

| Number | x - 1 in the set? | Run |
|---|---|---|
| 100 | no | 1 |
| 4 | yes, 3 | skip |
| 200 | no | 1 |
| 1 | no | 1, 2, 3, 4: length 4 |
| 3, 2 | yes | skip |

## Code

```java
class Solution {
    public int longestConsecutive(int[] nums) {
        Set<Integer> set = new HashSet<>();
        for (int number : nums) set.add(number);
        int best = 0;
        for (int x : set) {
            if (set.contains(x - 1)) continue;
            int end = x;
            while (set.contains(end + 1)) end++;
            best = Math.max(best, end - x + 1);
        }
        return best;
    }
}
```

```python
class Solution:
    def longestConsecutive(self, nums):
        numbers, best = set(nums), 0
        for x in numbers:
            if x - 1 in numbers:
                continue
            end = x
            while end + 1 in numbers:
                end += 1
            best = max(best, end - x + 1)
        return best
```

## Mistakes to avoid

- Counting from every number: a long run then costs O(n²).
- Looping over the array instead of the set: many equal start values repeat the whole count.

## Test yourself

### Q: There is a loop inside a loop. Why is it O(n)?

The inner loop runs only for starts, and each number belongs to exactly one run. In total it takes at most n steps.

### Q: How does the sorting way treat equal numbers?

It skips them: they neither extend nor break the run.
