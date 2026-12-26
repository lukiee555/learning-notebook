---
title: Climbing Stairs
summary: Ways to a step = ways to the two steps before it
tags: dp, 1d
problem: DSA-17-02-01
added: 2026-12-27
updated: 2026-12-27
---

![Climbing Stairs: Ways to a step = ways to the two steps before it](images/climbing-stairs-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Count ways: add the choices.
- **Remember:** Fibonacci with a different start.
- **Cost:** O(n) time, O(1) space.

## Problem

You climb a staircase of `n` steps and take 1 or 2 steps each time. Return how many different ways lead to the top.

```text
n = 3
output = 3: 1+1+1, 1+2, 2+1
```

## Approach

| Way | Time | Space |
|---|---|---|
| Plain recursion | O(2ⁿ) | O(n) |
| Memory or table | O(n) | O(n) |
| Keep the last two numbers | O(n) | O(1) |

Steps for the best way:

1. State: ways to stand on step i.
2. The last move came from step i - 1 or i - 2.
3. So ways(i) = ways(i - 1) + ways(i - 2).
4. Base: there is 1 way to be at step 0 and 1 way to step 1.

## Dry run

n = 4

| Step | From one below | From two below | Ways |
|---|---|---|---|
| 2 | 1 | 1 | 2 |
| 3 | 2 | 1 | 3 |
| 4 | 3 | 2 | 5 |

## Code

```java
class Solution {
    public int climbStairs(int n) {
        int before = 1, now = 1;
        for (int i = 2; i <= n; i++) {
            int next = before + now;
            before = now;
            now = next;
        }
        return now;
    }
}
```

```python
class Solution:
    def climbStairs(self, n):
        before, now = 1, 1
        for _ in range(2, n + 1):
            before, now = now, before + now
        return now
```

## Mistakes to avoid

- Counting 0 ways for step 0: standing still is one way.
- Adding 1 for the move: we count ways, not moves.

## Test yourself

### Q: What changes when you may take up to k steps?

Add the last k answers instead of two. A running sum keeps it at O(n).

### Q: Why do we add and not take a maximum?

The question asks how many ways, and every different last move gives different ways.
