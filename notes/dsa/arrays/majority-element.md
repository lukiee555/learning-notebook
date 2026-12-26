---
title: Majority Element
summary: Let different values cancel each other
tags: array, voting
problem: DSA-03-03-01
added: 2026-12-27
updated: 2026-12-27
---

![Majority Element: Let different values cancel each other](images/majority-element-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Boyer-Moore voting.
- **Remember:** the majority has more votes than all others together.
- **Cost:** O(n) time, O(1) space.

## Problem

Return the value that appears more than n / 2 times. It always exists.

```text
nums = [7, 0, 0, 1, 7, 7, 2, 7, 7]
output = 7, five times out of nine
```

## Approach

| Way | Time | Space |
|---|---|---|
| Count with a hash map | O(n) | O(n) |
| Sort and take the middle | O(n log n) | O(1) extra |
| Voting | O(n) | O(1) |

Steps for the best way:

1. Keep one candidate and a count.
2. Count is 0: the current value becomes the candidate.
3. Same as the candidate: count + 1. Different: count - 1.
4. The last candidate is the answer.
5. Not sure a majority exists? Count it once more.

## Dry run

| Value | Candidate | Count |
|---|---|---|
| 7 | 7 | 1 |
| 0 | 7 | 0 |
| 0 | 0 | 1 |
| 1 | 0 | 0 |
| 7, 7 | 7 | 2 |
| 2 | 7 | 1 |
| 7, 7 | 7 | 3 |

## Code

```java
class Solution {
    public int majorityElement(int[] nums) {
        int candidate = 0, count = 0;
        for (int number : nums) {
            if (count == 0) candidate = number;
            count += number == candidate ? 1 : -1;
        }
        return candidate;
    }
}
```

```python
class Solution:
    def majorityElement(self, nums):
        candidate, count = None, 0
        for number in nums:
            if count == 0:
                candidate = number
            count += 1 if number == candidate else -1
        return candidate
```

## Mistakes to avoid

- Trusting the candidate when a majority is not promised: count it again.
- Thinking the final count is how often the value appears.

## Test yourself

### Q: Why does cancelling work?

Each step down removes one candidate vote and one other vote. The majority has more votes than all others, so some of its votes must be left.

### Q: Why does sorting put it in the middle?

A value that fills more than half of the array covers the middle place wherever its block starts.
