---
title: Asteroid Collision
summary: Only right then left can crash
tags: stack, simulation
problem: DSA-12-03-03
added: 2026-12-27
updated: 2026-12-27
---

![Asteroid Collision: Only right then left can crash](images/asteroid-collision-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Stack of survivors.
- **Remember:** a crash needs a right mover on the stack and a left mover arriving.
- **Cost:** O(n) time, O(n) space.

## Problem

Each number is an asteroid. Its size is the value without the sign. Positive moves right and negative moves left, all at the same speed. When two meet, the smaller one explodes, and equal ones both explode. Return what is left.

```text
asteroids = [10, 20, -10]
output = [10, 20]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Remove crashing neighbours again and again | O(n²) | O(n) |
| Stack | O(n) | O(n) |

Steps for the best way:

1. Moving right: push it.
2. Moving left: remove smaller right movers from the top.
3. The top is an equal right mover: both are gone.
4. The top is a larger right mover: the new one is gone.
5. Nothing in the way: push it.

## Dry run

asteroids = [10, 2, -5]

| Asteroid | What happens | Stack |
|---|---|---|
| 10 | push | 10 |
| 2 | push | 10, 2 |
| -5 | 2 explodes | 10 |
| -5 | 10 is larger, -5 explodes | 10 |

## Code

```java
class Solution {
    public int[] asteroidCollision(int[] asteroids) {
        Deque<Integer> stack = new ArrayDeque<>();
        for (int a : asteroids) {
            boolean alive = true;
            while (alive && a < 0 && !stack.isEmpty() && stack.peekLast() > 0) {
                int top = stack.peekLast();
                if (top <= -a) stack.pollLast();
                if (top >= -a) alive = false;
            }
            if (alive) stack.addLast(a);
        }
        return stack.stream().mapToInt(Integer::intValue).toArray();
    }
}
```

```python
class Solution:
    def asteroidCollision(self, asteroids):
        stack = []
        for a in asteroids:
            alive = True
            while alive and a < 0 and stack and stack[-1] > 0:
                top = stack[-1]
                if top <= -a:
                    stack.pop()
                if top >= -a:
                    alive = False
            if alive:
                stack.append(a)
        return stack
```

## Mistakes to avoid

- Letting [-5, 5] crash: they move away from each other.
- Checking the top only once: one asteroid can destroy several.

## Test yourself

### Q: What does the final stack always look like?

Left movers first, then right movers. Any other order would still crash.

### Q: Why is it O(n)?

Each asteroid enters the stack at most once and leaves it at most once.
