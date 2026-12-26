---
title: N Queens
summary: One queen per row, with three lists of blocked lines
tags: recursion, backtracking, matrix
problem: DSA-07-05-03
added: 2026-12-27
updated: 2026-12-27
---

![N Queens: One queen per row, with three lists of blocked lines](images/n-queens-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Place, go on, take back.
- **Remember:** row + col and row - col name the two diagonals.
- **Cost:** O(n!) time, O(n) space besides the answers.

## Problem

Place `n` queens on an n × n board so that no two attack each other. Return all boards, with `Q` for a queen and a dot for an empty cell.

```text
n = 4
board 1: .Q..  ...Q  Q...  ..Q.
board 2: ..Q.  Q...  ...Q  .Q..
```

## Approach

| Way | Time | Space |
|---|---|---|
| Look along all lines for every cell | O(n! × n) | O(n²) |
| Remember blocked columns and diagonals | O(n!) | O(n) |

Steps for the best way:

1. Go row by row. All rows done: save the board.
2. Try every column of the row.
3. Skip it if its column or one of its diagonals is blocked.
4. Block all three, go to the next row, then free them.

## Dry run

n = 4, first queen at column 0

| Row | Free columns | Action |
|---|---|---|
| 0 | 0, 1, 2, 3 | place at 0 |
| 1 | 2, 3 | place at 2 |
| 2 | none | back to row 1 |
| 1 | 3 | place at 3 |
| 2 | 1 | place at 1 |
| 3 | none | back to row 0, try column 1 |

## Code

```java
class Solution {
    public List<List<String>> solveNQueens(int n) {
        List<List<String>> out = new ArrayList<>();
        place(0, n, new int[n], new boolean[n], new boolean[2 * n], new boolean[2 * n], out);
        return out;
    }

    private void place(int row, int n, int[] at, boolean[] cols, boolean[] down, boolean[] up,
            List<List<String>> out) {
        if (row == n) {
            List<String> board = new ArrayList<>();
            for (int c : at) board.add(".".repeat(c) + "Q" + ".".repeat(n - 1 - c));
            out.add(board);
            return;
        }
        for (int c = 0; c < n; c++) {
            int d = row - c + n, u = row + c;
            if (cols[c] || down[d] || up[u]) continue;
            at[row] = c;
            cols[c] = down[d] = up[u] = true;
            place(row + 1, n, at, cols, down, up, out);
            cols[c] = down[d] = up[u] = false;
        }
    }
}
```

```python
class Solution:
    def solveNQueens(self, n):
        out, at = [], []
        cols, down, up = set(), set(), set()
        def place(row):
            if row == n:
                out.append(["." * c + "Q" + "." * (n - 1 - c) for c in at])
                return
            for c in range(n):
                if c in cols or row - c in down or row + c in up:
                    continue
                at.append(c)
                cols.add(c)
                down.add(row - c)
                up.add(row + c)
                place(row + 1)
                at.pop()
                cols.remove(c)
                down.remove(row - c)
                up.remove(row + c)
        place(0)
        return out
```

## Mistakes to avoid

- Freeing only the board cell and not the three blocked lines.
- A negative index for row - col in Java: add n.

## Test yourself

### Q: Why do all cells of a diagonal share one number?

One step down and right raises row and column by 1, so row - col stays the same. One step down and left keeps row + col.

### Q: Why is it less than nⁿ?

Each column can be used once, so there are at most n × (n-1) × (n-2) ... ways to go on.
