/**
 * Advent of Code 2024 - Day 2: Red-Nosed Reports
 * 
 * Problem: Analyze reactor safety reports to determine which are "safe"
 * 
 * Safe criteria:
 * 1. Levels must be either all increasing OR all decreasing
 * 2. Adjacent levels must differ by at least 1 and at most 3
 * 
 * Author: Nimesh Poudel
 * GitHub: github.com/nimeshpoudel7
 */

import * as fs from 'fs';
import * as path from 'path';

/**
 * Checks if a report is safe according to reactor safety rules
 * @param levels - Array of numbers representing a single report
 * @returns true if the report is safe, false otherwise
 */
function isReportSafe(levels: number[]): boolean {
  if (levels.length < 2) {
    return true; // Edge case: single level or empty is safe
  }

  // Determine if sequence should be increasing or decreasing
  const firstDiff = levels[1] - levels[0];
  
  // If first difference is 0, it's unsafe (must increase or decrease)
  if (firstDiff === 0) {
    return false;
  }
  
  const isIncreasing = firstDiff > 0;

  // Check all adjacent pairs
  for (let i = 0; i < levels.length - 1; i++) {
    const current = levels[i];
    const next = levels[i + 1];
    const diff = next - current;
    const absDiff = Math.abs(diff);

    // Check rule 2: difference must be between 1 and 3 (inclusive)
    if (absDiff < 1 || absDiff > 3) {
      return false;
    }

    // Check rule 1: must maintain consistent direction
    if (isIncreasing && diff <= 0) {
      return false; // Should be increasing but isn't
    }
    if (!isIncreasing && diff >= 0) {
      return false; // Should be decreasing but isn't
    }
  }

  return true;
}

/**
 * Parse input file and count safe reports
 * @param inputPath - Path to the input file
 * @returns Number of safe reports
 */
function analyzeSafetyReports(inputPath: string): number {
  try {
    const fileContent = fs.readFileSync(inputPath, 'utf-8');
    const lines = fileContent.trim().split('\n');
    
    let safeCount = 0;

    for (const line of lines) {
      // Parse line into array of numbers
      const levels = line.trim().split(/\s+/).map(num => parseInt(num, 10));
      
      // Check if report is safe
      if (isReportSafe(levels)) {
        safeCount++;
      }
    }

    return safeCount;
  } catch (error) {
    console.error('Error reading or processing file:', error);
    throw error;
  }
}

/**
 * Run test cases with example data
 */
function runTests(): void {
  const testCases = [
    { levels: [7, 6, 4, 2, 1], expected: true, description: 'decreasing by 1-2' },
    { levels: [1, 2, 7, 8, 9], expected: false, description: 'increase of 5' },
    { levels: [9, 7, 6, 2, 1], expected: false, description: 'decrease of 4' },
    { levels: [1, 3, 2, 4, 5], expected: false, description: 'mixed direction' },
    { levels: [8, 6, 4, 4, 1], expected: false, description: 'no change (4 4)' },
    { levels: [1, 3, 6, 7, 9], expected: true, description: 'increasing by 1-3' },
  ];

  console.log('Running test cases...\n');
  let passed = 0;
  
  testCases.forEach((test, index) => {
    const result = isReportSafe(test.levels);
    const status = result === test.expected ? '✓ PASS' : '✗ FAIL';
    console.log(`Test ${index + 1}: ${status}`);
    console.log(`  Levels: [${test.levels.join(', ')}]`);
    console.log(`  Expected: ${test.expected} (${test.description})`);
    console.log(`  Got: ${result}\n`);
    
    if (result === test.expected) {
      passed++;
    }
  });

  console.log(`Tests passed: ${passed}/${testCases.length}`);
  
  if (passed === testCases.length) {
    console.log('✓ All tests passed!\n');
  } else {
    console.log('✗ Some tests failed\n');
  }
}

/**
 * Main execution
 */
function main(): void {
  console.log('='.repeat(60));
  console.log('Advent of Code 2024 - Day 2: Red-Nosed Reports');
  console.log('='.repeat(60));
  console.log();

  // Run tests with example data
  runTests();

  // Process actual input file if it exists
  const inputPath = path.join(__dirname, 'input.txt');
  
  if (fs.existsSync(inputPath)) {
    try {
      const safeReports = analyzeSafetyReports(inputPath);
      console.log('='.repeat(60));
      console.log('RESULT');
      console.log('='.repeat(60));
      console.log(`Number of safe reports: ${safeReports}`);
      console.log('='.repeat(60));
    } catch (error) {
      console.error('Error processing input file');
    }
  } else {
    console.log('Note: Create an "input.txt" file in the same directory to analyze your puzzle input');
  }
}

// Run if executed directly
if (require.main === module) {
  main();
}

// Export for testing
export { isReportSafe, analyzeSafetyReports };
