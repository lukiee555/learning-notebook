---
title: Majority Element II
summary: At most two values can pass n / 3, so keep two candidates
tags: array, voting
problem: DSA-03-04-01
added: 2026-12-27
updated: 2026-12-27
---

![Majority Element II: At most two values can pass n / 3, so keep two candidates](images/majority-element-2-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Voting with two candidates.
- **Remember:** always count the two again at the end.
- **Cost:** O(n) time, O(1) space.

## Problem

Return every value that appears more than n / 3 times, in any order. There can be none, one or two.

```text
nums = [1, 2, 1, 1, 3, 2, 2]
output = [1, 2], each three times out of seven
```

## Approach

| Way | Time | Space |
|---|---|---|
| Hash map of counts | O(n) | O(n) |
| Two candidates, then a check | O(n) | O(1) |

Steps for the best way:

1. The value equals a candidate: add 1 to its count.
2. Otherwise, a count is 0: this value takes that place with count 1.
3. Otherwise, take 1 away from both counts.
4. Count both candidates again and keep those above n / 3.

## Dry run

| Value | Candidate A | Candidate B |
|---|---|---|
| 1 | 1, count 1 | none |
| 2 | 1, count 1 | 2, count 1 |
| 1, 1 | 1, count 3 | 2, count 1 |
| 3 | 1, count 2 | 2, count 0 |
| 2, 2 | 1, count 2 | 2, count 2 |

## Code

```java
class Solution {
    public List<Integer> majorityElementTwo(int[] nums) {
        int a = 0, b = 0, countA = 0, countB = 0;
        for (int x : nums) {
            if (countA > 0 && x == a) countA++;
            else if (countB > 0 && x == b) countB++;
            else if (countA == 0) { a = x; countA = 1; }
            else if (countB == 0) { b = x; countB = 1; }
            else { countA--; countB--; }
        }
        int realA = 0, realB = 0;
        for (int x : nums) {
            if (x == a) realA++;
            else if (x == b) realB++;
        }
        List<Integer> out = new ArrayList<>();
        if (realA > nums.length / 3) out.add(a);
        if (realB > nums.length / 3) out.add(b);
        return out;
    }
}
```

```python
class Solution:
    def majorityElementTwo(self, nums):
        a = b = None
        count_a = count_b = 0
        for x in nums:
            if x == a:
                count_a += 1
            elif x == b:
                count_b += 1
            elif count_a == 0:
                a, count_a = x, 1
            elif count_b == 0:
                b, count_b = x, 1
            else:
                count_a -= 1
                count_b -= 1
        return [x for x in {a, b} if x is not None and nums.count(x) > len(nums) // 3]
```

## Mistakes to avoid

- Checking for a zero count before checking for a match, so one value fills both places.
- Skipping the final count: the candidates may be wrong.

## Test yourself

### Q: Why can at most two values pass n / 3?

Three of them would need more than n places in total.

### Q: What does one step down of both counts remove?

Three different values at once. A value above n / 3 cannot be removed completely that way.
