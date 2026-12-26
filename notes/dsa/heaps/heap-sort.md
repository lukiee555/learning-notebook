---
title: Heap Sort
summary: Build a max heap, then move the top to the end again and again
tags: heap, sorting
problem: DSA-15-01-08
added: 2026-12-27
updated: 2026-12-27
---

![Heap Sort: Build a max heap, then move the top to the end again and again](images/heap-sort-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** The largest is always on top.
- **Remember:** children of i are at 2i + 1 and 2i + 2.
- **Cost:** O(n log n) time, O(1) extra space.

## Problem

Sort an array in place with a heap. In a max heap every parent is at least as large as its children.

```text
nums = [4, 10, 3, 5, 1]
result = [1, 3, 4, 5, 10]
```

## Approach

| Way | Time | Space |
|---|---|---|
| Merge sort | O(n log n) | O(n) |
| Heap sort | O(n log n) | O(1) extra |

Steps for the best way:

1. Build the heap: sink every parent, from the last one back to the root.
2. Swap the root with the last place of the heap.
3. The heap is now one place shorter.
4. Sink the new root. Repeat until one place is left.

## Dry run

Tree: `[10, 5, 3, 4, 1]`

| Step | Heap, then the sorted part |
|---|---|
| Heap built | 10 5 3 4 1 |
| Swap and sink | 5 4 3 1 then 10 |
| Again | 4 1 3 then 5 10 |
| Again | 3 1 then 4 5 10 |
| Again | 1 then 3 4 5 10 |

## Code

```java
class Solution {
    public void heapSort(int[] nums) {
        int n = nums.length;
        for (int i = n / 2 - 1; i >= 0; i--) sink(nums, i, n);
        for (int end = n - 1; end > 0; end--) {
            swap(nums, 0, end);
            sink(nums, 0, end);
        }
    }

    private void sink(int[] a, int i, int size) {
        while (true) {
            int largest = i, left = 2 * i + 1, right = left + 1;
            if (left < size && a[left] > a[largest]) largest = left;
            if (right < size && a[right] > a[largest]) largest = right;
            if (largest == i) return;
            swap(a, i, largest);
            i = largest;
        }
    }

    private void swap(int[] a, int x, int y) {
        int temp = a[x];
        a[x] = a[y];
        a[y] = temp;
    }
}
```

```python
class Solution:
    def heapSort(self, nums):
        def sink(i, size):
            while True:
                largest = i
                for child in (2 * i + 1, 2 * i + 2):
                    if child < size and nums[child] > nums[largest]:
                        largest = child
                if largest == i:
                    return
                nums[i], nums[largest] = nums[largest], nums[i]
                i = largest
        n = len(nums)
        for i in range(n // 2 - 1, -1, -1):
            sink(i, n)
        for end in range(n - 1, 0, -1):
            nums[0], nums[end] = nums[end], nums[0]
            sink(0, end)
```

## Mistakes to avoid

- Building the heap from the front: start at the last parent and go back.
- Sinking into the sorted end: pass the smaller size.
- Expecting equal values to keep their order: heap sort is not stable.

## Test yourself

### Q: Why does building the heap take O(n) and not O(n log n)?

Most nodes are near the bottom and sink only a little. The sum of all these short moves stays below 2n.

### Q: Why is quick sort often faster in practice?

It reads neighbouring places, which suits the cache. A heap jumps around in the array.
