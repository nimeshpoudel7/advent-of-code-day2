# Advent of Code 2024 - Day 2: Red-Nosed Reports

## Problem Description

Analyze reactor safety reports to determine which are "safe" based on the Red-Nosed reactor safety systems requirements.

A report is **safe** if:
1. The levels are either **all increasing** OR **all decreasing**
2. Any two adjacent levels differ by **at least 1** and **at most 3**

## Example

```
7 6 4 2 1  → Safe (decreasing by 1-2)
1 2 7 8 9  → Unsafe (increase of 5 between 2 and 7)
9 7 6 2 1  → Unsafe (decrease of 4 between 6 and 2)
1 3 2 4 5  → Unsafe (mixed direction)
8 6 4 4 1  → Unsafe (no change between 4 and 4)
1 3 6 7 9  → Safe (increasing by 1-3)
```

## Solution Approach

### Algorithm Complexity
- **Time Complexity:** O(n × m) where n = number of reports, m = average report length
- **Space Complexity:** O(1) per report (constant space for checking)

### Key Design Decisions

1. **Direction Detection:** Determine expected direction from first difference
2. **Single Pass Validation:** Check both rules in one iteration through levels
3. **Early Exit:** Return false immediately when a rule is violated
4. **Edge Case Handling:** Gracefully handle empty or single-level reports

## Installation & Usage

### Prerequisites
- Node.js 16+ 
- TypeScript 4.5+

### Setup

```bash
# Install dependencies
npm install

# Run the solution with test cases
npm start

# Or run directly with ts-node
npx ts-node advent-of-code-2024-day2.ts

# Run tests
npm test
```

### Input File

Create an `input.txt` file in the same directory with your puzzle input:

```
7 6 4 2 1
1 2 7 8 9
9 7 6 2 1
...
```

## Code Structure

```typescript
isReportSafe(levels: number[]): boolean
  ↓
  Validates a single report against safety rules

analyzeSafetyReports(inputPath: string): number
  ↓
  Processes entire input file and counts safe reports

runTests(): void
  ↓
  Validates solution against provided examples
```

## Test Results

All example test cases pass:
- ✓ Test 1: [7, 6, 4, 2, 1] → Safe
- ✓ Test 2: [1, 2, 7, 8, 9] → Unsafe
- ✓ Test 3: [9, 7, 6, 2, 1] → Unsafe
- ✓ Test 4: [1, 3, 2, 4, 5] → Unsafe
- ✓ Test 5: [8, 6, 4, 4, 1] → Unsafe
- ✓ Test 6: [1, 3, 6, 7, 9] → Safe

Expected safe count: **2** ✓

## Production Considerations

This solution demonstrates:
- ✅ Clean, readable TypeScript code
- ✅ Comprehensive error handling
- ✅ Unit tests with example data
- ✅ Proper type annotations
- ✅ JSDoc documentation
- ✅ Modular, testable functions
- ✅ Efficient O(n) algorithm per report

## Author

**Nimesh Poudel**
- Email: nimeshpoudel04@gmail.com
- LinkedIn: [linkedin.com/in/nimeshpoudel](https://linkedin.com/in/nimeshpoudel)
- Location: Edmonton, Alberta, Canada

## License

MIT License - feel free to use this code for learning purposes.
