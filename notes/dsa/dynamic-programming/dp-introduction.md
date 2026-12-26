---
title: Dynamic Programming Introduction
summary: Solve each smaller question once and reuse the answer
tags: dp, recursion, basics
problem: DSA-17-01-01
added: 2026-12-27
updated: 2026-12-27
---

![Dynamic Programming Introduction: Solve each smaller question once and reuse the answer](images/dp-introduction-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Recursion with a memory.
- **Remember:** state, choices, base case: write these three first.
- **Cost:** number of states × work for one state.

## What it is

Dynamic programming (DP) helps when a question splits into smaller ones that come back again and again. Fibonacci shows it: `fib(5)` asks for `fib(3)` twice and `fib(2)` three times. Save each answer and the extra work is gone.

```text
fib(n) = fib(n - 1) + fib(n - 2)
fib(0) = 0, fib(1) = 1
```

## How to write one

- **State:** which numbers describe a smaller question? Often an index.
- **Choices:** try every possible move from this state.
- **Combine:** count adds up, best takes min or max.
- **Base case:** the smallest question, answered directly.
- Write the recursion first, then add memory, then turn it into a loop.

## Where the time goes

| fib(n) | Calls without memory | With memory |
|---|---|---|
| fib(5) | 15 | 9 |
| fib(10) | 177 | 19 |
| fib(30) | 2,692,537 | 59 |

## Three ways to write it

| Way | Time | Space |
|---|---|---|
| Top down: recursion with saved answers | O(n) | O(n) |
| Bottom up: fill a table from the base case | O(n) | O(n) |
| Only the last values you need | O(n) | O(1) |

## Code

```java
class Solution {
    // Top down
    public int fibMemo(int n) {
        return solve(n, new Integer[n + 1]);
    }

    private int solve(int n, Integer[] memo) {
        if (n <= 1) return n;
        if (memo[n] != null) return memo[n];
        return memo[n] = solve(n - 1, memo) + solve(n - 2, memo);
    }

    // Bottom up, keeping only the last two
    public int fib(int n) {
        int a = 0, b = 1;
        for (int i = 0; i < n; i++) {
            int next = a + b;
            a = b;
            b = next;
        }
        return a;
    }
}
```

```python
class Solution:
    def fibMemo(self, n):  # top down
        memo = {}
        def solve(n):
            if n <= 1:
                return n
            if n not in memo:
                memo[n] = solve(n - 1) + solve(n - 2)
            return memo[n]
        return solve(n)

    def fib(self, n):  # bottom up, keeping only the last two
        a, b = 0, 1
        for _ in range(n):
            a, b = b, a + b
        return a
```

## Mistakes to avoid

- Starting with a table before the recursion is clear.
- A state that misses something the answer depends on.
- Using DP where questions never repeat: plain recursion is enough there.

## Test yourself

### Q: What two things must a question have for DP?

Smaller questions that repeat, and a best answer that is built from the best answers of the smaller ones.

### Q: When is top down better than bottom up?

When only some states are ever needed, or the filling order is hard to see. Bottom up avoids deep recursion and allows less memory.

### Q: How do you find the time without running it?

Count the different states and multiply by the work done in one state.
