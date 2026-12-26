---
title: Daily Temperatures
summary: Next greater element, but asking how far away
tags: stack, monotonic stack
after: DSA-12-03-01
link: https://leetcode.com/problems/daily-temperatures/
added: 2026-12-27
updated: 2026-12-27
---

![Daily Temperatures: Next greater element, but asking how far away](images/daily-temperatures-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Stack of days still waiting.
- **Remember:** store positions, the distance is their difference.
- **Cost:** O(n) time, O(n) space.

## Problem

For each day, return how many days you must wait for a warmer one. Write 0 when there is none.

```text
temperatures = [73, 74, 75, 71, 69, 72, 76, 73]
output = [1, 1, 4, 2, 1, 1, 0, 0]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Look ahead for every day | O(n²) | O(1) extra |
| Stack of waiting days | O(n) | O(n) |

Steps for the best way:

1. Go from left to right. The stack holds days without an answer.
2. Today is warmer than the day on top: its answer is today - that day. Remove it.
3. Repeat while that is true.
4. Push today.
5. Days left at the end keep 0.

## Dry run

| Day | Temperature | Answers found | Waiting days |
|---|---|---|---|
| 2 | 75 | day 1: 1 | 2 |
| 3, 4 | 71, 69 | none | 2, 3, 4 |
| 5 | 72 | day 4: 1, day 3: 2 | 2, 5 |
| 6 | 76 | day 5: 1, day 2: 4 | 6 |

## Code

```java
class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        int[] out = new int[temperatures.length];
        Deque<Integer> waiting = new ArrayDeque<>();
        for (int day = 0; day < temperatures.length; day++) {
            while (!waiting.isEmpty() && temperatures[waiting.peek()] < temperatures[day]) {
                int earlier = waiting.pop();
                out[earlier] = day - earlier;
            }
            waiting.push(day);
        }
        return out;
    }
}
```

```python
class Solution:
    def dailyTemperatures(self, temperatures):
        out, waiting = [0] * len(temperatures), []
        for day, now in enumerate(temperatures):
            while waiting and temperatures[waiting[-1]] < now:
                earlier = waiting.pop()
                out[earlier] = day - earlier
            waiting.append(day)
        return out
```

## Mistakes to avoid

- Storing temperatures: you then cannot tell the distance.
- Counting an equal temperature as warmer.

## Test yourself

### Q: What order do the waiting days have?

From bottom to top their temperatures never go up, so the coldest waiting day is on top.

### Q: Left to right or right to left?

Both work. From the left, a new day answers old ones. From the right, each day looks up its own answer.
