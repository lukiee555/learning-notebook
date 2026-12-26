---
title: Minimum Platforms
summary: Count trains that are in the station at the same time
tags: greedy, sorting, intervals
problem: DSA-10-02-07
added: 2026-12-27
updated: 2026-12-27
---

![Minimum Platforms: Count trains that are in the station at the same time](images/minimum-platforms-quick-revision.webp "Quick revision")

## Quick Revision

- **Pattern:** Two sorted lists, one timeline.
- **Remember:** at the same minute, the arrival counts first.
- **Cost:** O(n log n) time, O(1) extra space besides sorting.

## Problem

You get the arrival and departure times of all trains. Return the smallest number of platforms so that no train has to wait. A train that arrives when another leaves needs its own platform.

```text
arrival = [900, 940, 950, 1100, 1500, 1800]
departure = [910, 1200, 1120, 1130, 1900, 2000]
output = 3
```

## Approach

| Way | Time | Space |
|---|---|---|
| Compare every train with all others | O(n²) | O(1) |
| Sort both lists and walk | O(n log n) | O(1) extra |

Steps for the best way:

1. Sort the arrivals and the departures, each on its own.
2. Next event is an arrival (time <= next departure): platforms + 1.
3. Next event is a departure: platforms - 1.
4. Keep the highest number.

## Dry run

| Time | Event | In the station |
|---|---|---|
| 900 | arrive | 1 |
| 910 | leave | 0 |
| 940, 950, 1100 | arrive three times | 3 |
| 1120, 1130, 1200 | leave three times | 0 |
| 1500, 1800 | arrive twice | 2 |

## Code

```java
class Solution {
    public int findPlatform(int[] arrival, int[] departure) {
        Arrays.sort(arrival);
        Arrays.sort(departure);
        int now = 0, best = 0, out = 0;
        for (int time : arrival) {
            while (departure[out] < time) {
                now--;
                out++;
            }
            now++;
            best = Math.max(best, now);
        }
        return best;
    }
}
```

```python
class Solution:
    def findPlatform(self, arrival, departure):
        arrival.sort()
        departure.sort()
        now = best = out = 0
        for time in arrival:
            while departure[out] < time:
                now -= 1
                out += 1
            now += 1
            best = max(best, now)
        return best
```

## Mistakes to avoid

- Sorting trains as pairs and comparing only neighbours.
- Letting a departure at the same minute free the platform first.

## Test yourself

### Q: Why may the two lists be sorted on their own?

We only count how many trains are there, not which one leaves.

### Q: Where else does this fit?

Meeting rooms, guests in a hotel, and connections open at the same time.
