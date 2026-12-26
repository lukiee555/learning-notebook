---
title: Balanced Parentheses
summary: The last bracket opened must be the first one closed
tags: stack, string
problem: DSA-12-01-08
added: 2026-12-27
updated: 2026-12-27
---

![Balanced Parentheses: The last bracket opened must be the first one closed](images/balanced-parentheses-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Stack of open brackets.
- **Remember:** push the closing bracket you expect.
- **Cost:** O(n) time, O(n) space.

## Problem

A string holds only the brackets ( ) [ ] { }. Return whether every bracket is closed by the same kind and in the right order.

```text
"()[{}()]"   gives true
"[()"        gives false
```

## Approach

| Way | Time | Space |
|---|---|---|
| Remove "()", "[]" and "{}" until nothing changes | O(n²) | O(n) |
| Stack | O(n) | O(n) |

Steps for the best way:

1. An opening bracket: push the closing one that fits.
2. A closing bracket: it must equal the top. Take it off.
3. Stack empty too early or wrong kind: false.
4. At the end the stack must be empty.

## Dry run

s = "[{}]("

| Bracket | Stack after | Fine? |
|---|---|---|
| [ | ] | yes |
| { | ], } | yes |
| } | ] | matches |
| ] | empty | matches |
| ( | ) | end: not empty, false |

## Code

```java
class Solution {
    public boolean isValid(String str) {
        Deque<Character> stack = new ArrayDeque<>();
        for (char c : str.toCharArray()) {
            if (c == '(') stack.push(')');
            else if (c == '[') stack.push(']');
            else if (c == '{') stack.push('}');
            else if (stack.isEmpty() || stack.pop() != c) return false;
        }
        return stack.isEmpty();
    }
}
```

```python
class Solution:
    def isValid(self, str):
        closing, stack = {"(": ")", "[": "]", "{": "}"}, []
        for c in str:
            if c in closing:
                stack.append(closing[c])
            elif not stack or stack.pop() != c:
                return False
        return not stack
```

## Mistakes to avoid

- Returning true without checking that the stack is empty.
- Taking from an empty stack when the string starts with a closing bracket.
- Only counting brackets: "([)]" has equal counts but is wrong.

## Test yourself

### Q: When is a counter enough?

With one kind of bracket: +1, -1, never below 0, and 0 at the end.

### Q: Why push the closing bracket?

The check is then one comparison, with no need to look up pairs.
