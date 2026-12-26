---
title: Contains Duplicate
summary: A set tells you at once whether you have seen a value
tags: array, hash set
after: DSA-04-01-01
link: https://leetcode.com/problems/contains-duplicate/
added: 2026-12-27
updated: 2026-12-27
---

![Contains Duplicate: A set tells you at once whether you have seen a value](images/contains-duplicate-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Seen before? Ask a set.
- **Remember:** `add` in Java returns false for a repeat.
- **Cost:** O(n) time on average, O(n) space.

## Problem

Return true when any value appears at least twice.

```text
nums = [1, 2, 3, 1]
output = true
```

## Approach

| Way | Time | Space |
|---|---|---|
| Every pair | O(n²) | O(1) |
| Sort, compare neighbours | O(n log n) | O(1) extra |
| Hash set | O(n) average | O(n) |

Steps for the best way:

1. Start with an empty set.
2. The value is in the set: return true.
3. Otherwise add it and go on.
4. End reached: return false.

## Dry run

| Value | Set before | Result |
|---|---|---|
| 1 | empty | add |
| 2 | 1 | add |
| 3 | 1, 2 | add |
| 1 | 1, 2, 3 | true |

## Code

```java
class Solution {
    public boolean containsDuplicate(int[] nums) {
        Set<Integer> seen = new HashSet<>();
        for (int number : nums) {
            if (!seen.add(number)) return true;
        }
        return false;
    }
}
```

```python
class Solution:
    def containsDuplicate(self, nums):
        seen = set()
        for number in nums:
            if number in seen:
                return True
            seen.add(number)
        return False
```

## Mistakes to avoid

- Looking up values in a list: each search is O(n).
- Building the whole set first, when the repeat may be right at the start.

## Test yourself

### Q: What if the two equal values must be at most k places apart?

Keep only the last k values in the set, like a sliding window.

### Q: When is sorting the better choice?

When memory is tight and changing the order is allowed.
