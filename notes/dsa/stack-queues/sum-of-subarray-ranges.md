---
title: Sum of Subarray Ranges
summary: Count how often each number is the largest and the smallest
tags: stack, monotonic stack, counting
problem: DSA-12-03-05
added: 2026-12-27
updated: 2026-12-27
---

![Sum of Subarray Ranges: Count how often each number is the largest and the smallest](images/sum-of-subarray-ranges-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** What does each number add to the total?.
- **Remember:** ranges = sum of all maximums - sum of all minimums.
- **Cost:** O(n) time, O(n) space.

## Problem

The range of a run is its largest number minus its smallest. Return the sum of the ranges of all runs of neighbouring numbers.

```text
nums = [1, 2, 3]
output = 4: ranges 1, 1 and 2, and 0 for single numbers
```

## Approach

| Way | Time | Space |
|---|---|---|
| Every run, keep largest and smallest | O(n²) | O(1) |
| Count with monotonic stacks | O(n) | O(n) |

Steps for the best way:

1. A number is the smallest in runs that start after the last smaller one and end before the next smaller one.
2. Count = (places to the left) × (places to the right).
3. Do the same for the largest, with signs turned around.
4. Equal numbers: strict on one side, not strict on the other.
5. Add value × (times largest - times smallest).

## Dry run

Minimums of [3, 1, 2]

| Number | Starts | Ends | Times smallest |
|---|---|---|---|
| 3 | 1 | 1 | 1 |
| 1 | 2 | 2 | 4 |
| 2 | 1 | 1 | 1 |

## Code

```java
class Solution {
    public long subArrayRanges(int[] nums) {
        int[] minus = new int[nums.length];
        for (int i = 0; i < nums.length; i++) minus[i] = -nums[i];
        // the sum of maximums is minus the sum of minimums of the negated numbers
        return -sumOfMinimums(minus) - sumOfMinimums(nums);
    }

    private long sumOfMinimums(int[] a) {
        Deque<Integer> stack = new ArrayDeque<>();
        long sum = 0;
        for (int i = 0; i <= a.length; i++) {
            while (!stack.isEmpty() && (i == a.length || a[stack.peek()] >= a[i])) {
                int mid = stack.pop();
                int before = stack.isEmpty() ? -1 : stack.peek();
                sum += (long) a[mid] * (mid - before) * (i - mid);
            }
            stack.push(i);
        }
        return sum;
    }
}
```

```python
class Solution:
    def subArrayRanges(self, nums):
        def sum_of_minimums(a):
            stack, total = [], 0
            for i in range(len(a) + 1):
                while stack and (i == len(a) or a[stack[-1]] >= a[i]):
                    mid = stack.pop()
                    before = stack[-1] if stack else -1
                    total += a[mid] * (mid - before) * (i - mid)
                stack.append(i)
            return total
        # the sum of maximums is minus the sum of minimums of the negated numbers
        return -sum_of_minimums([-x for x in nums]) - sum_of_minimums(nums)
```

## Mistakes to avoid

- Strict comparison on both sides: runs with equal numbers are counted twice.
- Using `int` for the total in Java.

## Test yourself

### Q: Why (left places) × (right places)?

Every start can be combined with every end, and each pair is one run in which this number is the smallest.

### Q: How does this relate to the sum of subarray minimums?

That question is one half of this one. Solve it once and use it twice.
