---
title: Sliding Window and Two Pointers
summary: Four window patterns that cover most questions
tags: sliding window, two pointers, basics
problem: DSA-11-01-01
added: 2026-12-27
updated: 2026-12-27
---

![Sliding Window and Two Pointers: Four window patterns that cover most questions](images/sliding-window-introduction-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Reuse the last window instead of starting again.
- **Remember:** right always moves, left moves only when the rule breaks.
- **Cost:** O(n): each pointer walks the array at most once.

## What it is

A window is a run of neighbouring items between `left` and `right`. When it moves by one, only one item enters and one leaves, so there is no need to look at the middle again.

```text
nums = [3, 1, 2, 5, 4], window of 3
sums: 6, then 6 - 3 + 5 = 8, then 8 - 1 + 4 = 11
```

## Four patterns

- **Fixed window:** size k is given. One in, one out.
- **Longest valid:** grow on the right. When the rule breaks, shrink on the left.
- **Count windows:** exactly k = at most k - at most (k - 1).
- **Shortest valid:** grow until it is valid, then shrink while it stays valid.

## How to spot them

| Words in the question | Pattern | Example |
|---|---|---|
| "of size k" | Fixed | Maximum points from cards |
| "longest ... at most k" | Longest valid | Longest repeating replacement |
| "how many ... exactly k" | Count | Nice subarrays |
| "smallest ... that contains" | Shortest valid | Minimum window substring |

## Which kind of two pointers

| Way | Time | Good for |
|---|---|---|
| Same direction | O(n) | Windows and removing items |
| From both ends | O(n) | Sorted pairs, water, palindromes |
| Slow and fast | O(n) | Linked lists: middle and loop |

## Code

```java
class Solution {
    // Longest valid window: here the sum must be at most k, with no negative numbers
    public int longest(int[] nums, int k) {
        int left = 0, sum = 0, best = 0;
        for (int right = 0; right < nums.length; right++) {
            sum += nums[right];                       // take one in
            while (sum > k) sum -= nums[left++];      // rule broken: shrink
            best = Math.max(best, right - left + 1);  // valid again
        }
        return best;
    }
}
```

```python
class Solution:
    # Longest valid window: here the sum must be at most k, with no negative numbers
    def longest(self, nums, k):
        left = total = best = 0
        for right, number in enumerate(nums):
            total += number  # take one in
            while total > k:  # rule broken: shrink
                total -= nums[left]
                left += 1
            best = max(best, right - left + 1)  # valid again
        return best
```

## Mistakes to avoid

- Using a window on sums with negative numbers: shrinking no longer makes the sum smaller.
- Counting "exactly k" with one window: turn it into two "at most" counts.
- Updating the best answer while the window is not valid.

## Test yourself

### Q: Why is it O(n) although there is a while loop inside?

`left` only moves forward, at most n steps in the whole run.

### Q: Negative numbers and an exact sum: what do you use?

Prefix sums with a hash map.

### Q: Why can the inner `while` often be an `if` for the longest window?

A window shorter than the best cannot help, so it is fine to keep its size and just slide it.
