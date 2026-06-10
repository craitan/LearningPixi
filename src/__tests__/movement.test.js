import { describe, it, expect } from 'vitest';
import { moveLeft, moveRight, clamp, DEFAULT_SPEED } from '../movement.js';

describe('movement', () => {
  describe('moveLeft', () => {
    it('should decrease x by speed', () => {
      expect(moveLeft(100, 3)).toBe(97);
    });

    it('should not go below minX (default 0)', () => {
      expect(moveLeft(2, 5)).toBe(0);
    });

    it('should return minX when x - speed equals minX', () => {
      expect(moveLeft(3, 3)).toBe(0);
    });

    it('should respect custom minX boundary', () => {
      expect(moveLeft(12, 5, 10)).toBe(10);
    });

    it('should move normally when far from boundary', () => {
      expect(moveLeft(500, 3)).toBe(497);
    });

    it('should return 0 when already at 0', () => {
      expect(moveLeft(0, 3)).toBe(0);
    });
  });

  describe('moveRight', () => {
    it('should increase x by speed', () => {
      expect(moveRight(100, 3, 800)).toBe(103);
    });

    it('should not exceed maxX', () => {
      expect(moveRight(798, 5, 800)).toBe(800);
    });

    it('should return maxX when x + speed equals maxX', () => {
      expect(moveRight(797, 3, 800)).toBe(800);
    });

    it('should move normally when far from boundary', () => {
      expect(moveRight(100, 3, 800)).toBe(103);
    });

    it('should return maxX when already at maxX', () => {
      expect(moveRight(800, 3, 800)).toBe(800);
    });
  });

  describe('clamp', () => {
    it('should return value when within bounds', () => {
      expect(clamp(50, 0, 100)).toBe(50);
    });

    it('should return min when value is below min', () => {
      expect(clamp(-5, 0, 100)).toBe(0);
    });

    it('should return max when value is above max', () => {
      expect(clamp(150, 0, 100)).toBe(100);
    });

    it('should return min when value equals min', () => {
      expect(clamp(0, 0, 100)).toBe(0);
    });

    it('should return max when value equals max', () => {
      expect(clamp(100, 0, 100)).toBe(100);
    });
  });

  describe('DEFAULT_SPEED', () => {
    it('should be 3', () => {
      expect(DEFAULT_SPEED).toBe(3);
    });
  });
});
