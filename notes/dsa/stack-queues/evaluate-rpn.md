---
title: Evaluate Reverse Polish Notation
summary: Numbers wait on the stack until an operator needs two
tags: stack, maths
after: DSA-12-02-05
link: https://leetcode.com/problems/evaluate-reverse-polish-notation/
added: 2026-12-27
updated: 2026-12-27
---

![Evaluate Reverse Polish Notation: Numbers wait on the stack until an operator needs two](images/evaluate-rpn-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Take two, calculate, put one back.
- **Remember:** the first one you take is the right side.
- **Cost:** O(n) time, O(n) space.

## Problem

In postfix notation the operator comes after its two numbers. Calculate the result. Division cuts off the decimals towards zero.

```text
tokens = ["2", "1", "+", "3", "*"]
output = 9, because (2 + 1) × 3 = 9
```

## Approach

| Way | Time | Space |
|---|---|---|
| Search the list for an operator and replace | O(n²) | O(n) |
| Stack | O(n) | O(n) |

Steps for the best way:

1. A number: push it.
2. An operator: take b, then a.
3. Calculate `a operator b` and push the result.
4. One number is left at the end: the answer.

## Dry run

tokens = ["4", "13", "5", "/", "+"]

| Token | Stack after |
|---|---|
| 4, 13, 5 | 4, 13, 5 |
| / | 4, 2, from 13 / 5 |
| + | 6 |

## Code

```java
class Solution {
    public int evalRPN(String[] tokens) {
        Deque<Integer> stack = new ArrayDeque<>();
        for (String token : tokens) {
            if (!"+-*/".contains(token)) {
                stack.push(Integer.parseInt(token));
                continue;
            }
            int b = stack.pop(), a = stack.pop();
            stack.push(switch (token) {
                case "+" -> a + b;
                case "-" -> a - b;
                case "*" -> a * b;
                default -> a / b;
            });
        }
        return stack.pop();
    }
}
```

```python
class Solution:
    def evalRPN(self, tokens):
        work = {
            "+": lambda a, b: a + b,
            "-": lambda a, b: a - b,
            "*": lambda a, b: a * b,
            "/": lambda a, b: int(a / b),
        }
        stack = []
        for token in tokens:
            if token in work:
                b, a = stack.pop(), stack.pop()
                stack.append(work[token](a, b))
            else:
                stack.append(int(token))
        return stack.pop()
```

## Mistakes to avoid

- Swapping the two numbers for minus and divide.
- `//` in Python for negative numbers: it rounds down, so 7 // -2 is -4.
- Taking "-2" for an operator because it starts with a minus.

## Test yourself

### Q: Why does postfix need no brackets?

The order of the tokens already says what is calculated first.

### Q: How do you get postfix from a normal expression?

With a stack of operators: a new operator first sends out those with the same or a higher rank.
