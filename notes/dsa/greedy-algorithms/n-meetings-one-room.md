---
title: N Meetings in One Room
summary: Always take the meeting that ends first
tags: greedy, sorting, intervals
problem: DSA-10-02-03
added: 2026-12-27
updated: 2026-12-27
---

![N Meetings in One Room: Always take the meeting that ends first](images/n-meetings-one-room-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Sort by end time.
- **Remember:** an early end leaves the most room for the rest.
- **Cost:** O(n log n) time, O(n) space.

## Problem

Meetings have a start and an end time. One room holds one meeting at a time, and the next must start after the last one ended. Return the largest number of meetings.

```text
start = [1, 3, 0, 5, 8, 5], end = [2, 4, 6, 7, 9, 9]
output = 4: (1,2), (3,4), (5,7), (8,9)
```

## Approach

| Way | Time | Space |
|---|---|---|
| Try every set of meetings | O(2ⁿ × n) | O(n) |
| Sort by end | O(n log n) | O(n) |

Steps for the best way:

1. Sort the meetings by end time.
2. Keep `free`, the end of the last taken meeting.
3. Start is later than `free`: take it and update `free`.
4. Otherwise skip it.

## Dry run

| Meeting | Free since | Take? | Count |
|---|---|---|---|
| 1 to 2 | nothing yet | yes | 1 |
| 3 to 4 | 2 | yes | 2 |
| 0 to 6 | 4 | no | 2 |
| 5 to 7 | 4 | yes | 3 |
| 8 to 9 | 7 | yes | 4 |
| 5 to 9 | 9 | no | 4 |

## Code

```java
class Solution {
    public int maxMeetings(int[] start, int[] end) {
        Integer[] order = new Integer[start.length];
        for (int i = 0; i < order.length; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Integer.compare(end[a], end[b]));
        int count = 0, free = -1;
        for (int i : order) {
            if (start[i] > free) {
                count++;
                free = end[i];
            }
        }
        return count;
    }
}
```

```python
class Solution:
    def maxMeetings(self, start, end):
        count, free = 0, -1
        for stop, begin in sorted(zip(end, start)):
            if begin > free:
                count += 1
                free = stop
        return count
```

## Mistakes to avoid

- Sorting by start: one early but very long meeting blocks everything.
- Sorting by length: a short meeting can overlap two others.
- Using >= when the next meeting must start strictly later.

## Test yourself

### Q: Why is the earliest end always right?

In any best plan, replace the first meeting with the one that ends first. Everything after it still fits.

### Q: How do you get the smallest number of meetings to remove?

All meetings minus the largest number you can keep.
