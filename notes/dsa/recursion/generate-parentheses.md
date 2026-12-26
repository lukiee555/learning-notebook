---
title: Generate Parentheses
summary: Only add a bracket that can still end well
tags: recursion, backtracking, string
problem: DSA-07-01-02
added: 2026-12-27
updated: 2026-12-27
---

![Generate Parentheses: Only add a bracket that can still end well](images/generate-parentheses-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Build step by step under a rule.
- **Remember:** open while open < n, close while close < open.
- **Cost:** about 4ⁿ / √n results, each of length 2n.

## Problem

Return all correct strings with `n` pairs of round brackets.

```text
n = 3
output = ["((()))", "(()())", "(())()", "()(())", "()()()"]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Make all strings of 2n brackets and check each | O(4ⁿ × n) | O(n) |
| Build only valid starts | O(4ⁿ / √n) | O(n) extra |

Steps for the best way:

1. Keep the text and two counts: opened and closed.
2. Fewer than n opened: add `(` and go on.
3. Fewer closed than opened: add `)` and go on.
4. Length 2n: save the string.

## Dry run

n = 2

| Text | Opened | Closed | Next |
|---|---|---|---|
| ( | 1 | 0 | ( or ) |
| (( | 2 | 0 | only ) |
| (()) | 2 | 2 | save |
| () | 1 | 1 | only ( |
| ()() | 2 | 2 | save |

## Code

```java
class Solution {
    public List<String> generateParenthesis(int n) {
        List<String> out = new ArrayList<>();
        build("", 0, 0, n, out);
        return out;
    }

    private void build(String text, int opened, int closed, int n, List<String> out) {
        if (text.length() == 2 * n) {
            out.add(text);
            return;
        }
        if (opened < n) build(text + "(", opened + 1, closed, n, out);
        if (closed < opened) build(text + ")", opened, closed + 1, n, out);
    }
}
```

```python
class Solution:
    def generateParenthesis(self, n):
        out = []
        def build(text, opened, closed):
            if len(text) == 2 * n:
                out.append(text)
                return
            if opened < n:
                build(text + "(", opened + 1, closed)
            if closed < opened:
                build(text + ")", opened, closed + 1)
        build("", 0, 0)
        return out
```

## Mistakes to avoid

- Closing while closed < n: that allows ")(".
- Checking the whole string only at the end, which wastes most of the work.

## Test yourself

### Q: Why is there no undo step in this code?

Each call gets a new string. With one shared `StringBuilder` you must remove the last character after each call.

### Q: How many results are there?

The Catalan numbers: 1, 2, 5, 14, 42 for n = 1 to 5.
