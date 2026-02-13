/**
 * Unit tests for Advent of Code 2024 - Day 2: Red-Nosed Reports
 */

import { isReportSafe } from './advent-of-code-2024-day2';

describe('Red-Nosed Reports Safety Analysis', () => {
  describe('isReportSafe - Example Test Cases', () => {
    test('should return true for [7, 6, 4, 2, 1] - all decreasing by 1-2', () => {
      expect(isReportSafe([7, 6, 4, 2, 1])).toBe(true);
    });

    test('should return false for [1, 2, 7, 8, 9] - increase of 5', () => {
      expect(isReportSafe([1, 2, 7, 8, 9])).toBe(false);
    });

    test('should return false for [9, 7, 6, 2, 1] - decrease of 4', () => {
      expect(isReportSafe([9, 7, 6, 2, 1])).toBe(false);
    });

    test('should return false for [1, 3, 2, 4, 5] - mixed direction', () => {
      expect(isReportSafe([1, 3, 2, 4, 5])).toBe(false);
    });

    test('should return false for [8, 6, 4, 4, 1] - no change', () => {
      expect(isReportSafe([8, 6, 4, 4, 1])).toBe(false);
    });

    test('should return true for [1, 3, 6, 7, 9] - all increasing by 1-3', () => {
      expect(isReportSafe([1, 3, 6, 7, 9])).toBe(true);
    });
  });

  describe('isReportSafe - Edge Cases', () => {
    test('should return true for empty array', () => {
      expect(isReportSafe([])).toBe(true);
    });

    test('should return true for single element', () => {
      expect(isReportSafe([5])).toBe(true);
    });

    test('should return true for two elements with valid difference', () => {
      expect(isReportSafe([1, 3])).toBe(true);
      expect(isReportSafe([10, 8])).toBe(true);
    });

    test('should return false for two elements with no difference', () => {
      expect(isReportSafe([5, 5])).toBe(false);
    });

    test('should return false for two elements with difference > 3', () => {
      expect(isReportSafe([1, 5])).toBe(false);
      expect(isReportSafe([10, 6])).toBe(false);
    });
  });

  describe('isReportSafe - Boundary Cases', () => {
    test('should return true for exact difference of 1', () => {
      expect(isReportSafe([1, 2, 3, 4, 5])).toBe(true);
      expect(isReportSafe([5, 4, 3, 2, 1])).toBe(true);
    });

    test('should return true for exact difference of 3', () => {
      expect(isReportSafe([1, 4, 7, 10])).toBe(true);
      expect(isReportSafe([10, 7, 4, 1])).toBe(true);
    });

    test('should return true for mixed differences within 1-3 range', () => {
      expect(isReportSafe([1, 3, 4, 7, 8])).toBe(true); // +2, +1, +3, +1
      expect(isReportSafe([10, 8, 7, 4, 3])).toBe(true); // -2, -1, -3, -1
    });

    test('should return false for difference of 4', () => {
      expect(isReportSafe([1, 5, 6])).toBe(false);
      expect(isReportSafe([10, 6, 5])).toBe(false);
    });
  });

  describe('isReportSafe - Direction Consistency', () => {
    test('should return false when direction changes from increasing to decreasing', () => {
      expect(isReportSafe([1, 3, 2])).toBe(false);
      expect(isReportSafe([1, 4, 5, 4])).toBe(false);
    });

    test('should return false when direction changes from decreasing to increasing', () => {
      expect(isReportSafe([5, 3, 4])).toBe(false);
      expect(isReportSafe([10, 7, 6, 8])).toBe(false);
    });

    test('should maintain consistent increasing direction', () => {
      expect(isReportSafe([1, 2, 4, 5, 8])).toBe(true);
    });

    test('should maintain consistent decreasing direction', () => {
      expect(isReportSafe([20, 18, 15, 14, 11])).toBe(true);
    });
  });

  describe('isReportSafe - Longer Sequences', () => {
    test('should handle longer safe increasing sequences', () => {
      expect(isReportSafe([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])).toBe(true);
    });

    test('should handle longer safe decreasing sequences', () => {
      expect(isReportSafe([20, 19, 18, 17, 16, 15, 14, 13])).toBe(true);
    });

    test('should detect unsafe pattern in longer sequence', () => {
      expect(isReportSafe([1, 2, 3, 4, 5, 6, 7, 11, 12])).toBe(false); // jump of 4
    });
  });

  describe('isReportSafe - Negative Numbers', () => {
    test('should handle negative numbers correctly', () => {
      expect(isReportSafe([-5, -3, -2, 0, 1])).toBe(true);
      expect(isReportSafe([5, 3, 1, -1, -3])).toBe(true);
    });

    test('should detect unsafe patterns with negative numbers', () => {
      expect(isReportSafe([-1, -5, -6])).toBe(false); // decrease of 4
      expect(isReportSafe([-5, -1, 0])).toBe(false); // increase of 4
    });
  });
});
