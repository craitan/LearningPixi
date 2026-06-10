import { describe, it, expect } from 'vitest';
import { isGameKey, processKeyDown, processKeyUp, KEYS } from '../input.js';

describe('input', () => {
  describe('KEYS', () => {
    it('should define recognized key constants', () => {
      expect(KEYS.LEFT).toBe('ArrowLeft');
      expect(KEYS.RIGHT).toBe('ArrowRight');
      expect(KEYS.JUMP).toBe(' ');
    });
  });

  describe('isGameKey', () => {
    it('should return true for ArrowLeft', () => {
      expect(isGameKey('ArrowLeft')).toBe(true);
    });

    it('should return true for ArrowRight', () => {
      expect(isGameKey('ArrowRight')).toBe(true);
    });

    it('should return true for space (jump)', () => {
      expect(isGameKey(' ')).toBe(true);
    });

    it('should return false for unrecognized keys', () => {
      expect(isGameKey('a')).toBe(false);
      expect(isGameKey('Enter')).toBe(false);
      expect(isGameKey('ArrowUp')).toBe(false);
      expect(isGameKey('ArrowDown')).toBe(false);
    });
  });

  describe('processKeyDown', () => {
    const baseState = { moveLeft: false, moveRight: false, isJumping: false };

    it('should set moveLeft to true on ArrowLeft', () => {
      const result = processKeyDown('ArrowLeft', baseState);
      expect(result.moveLeft).toBe(true);
      expect(result.moveRight).toBe(false);
      expect(result.shouldJump).toBe(false);
    });

    it('should set moveRight to true on ArrowRight', () => {
      const result = processKeyDown('ArrowRight', baseState);
      expect(result.moveLeft).toBe(false);
      expect(result.moveRight).toBe(true);
      expect(result.shouldJump).toBe(false);
    });

    it('should trigger jump on space when not jumping', () => {
      const result = processKeyDown(' ', baseState);
      expect(result.shouldJump).toBe(true);
    });

    it('should NOT trigger jump on space when already jumping', () => {
      const jumpingState = { ...baseState, isJumping: true };
      const result = processKeyDown(' ', jumpingState);
      expect(result.shouldJump).toBe(false);
    });

    it('should preserve existing moveRight when ArrowLeft pressed', () => {
      const state = { moveLeft: false, moveRight: true, isJumping: false };
      const result = processKeyDown('ArrowLeft', state);
      expect(result.moveLeft).toBe(true);
      expect(result.moveRight).toBe(true);
    });

    it('should not change state for unrecognized key', () => {
      const result = processKeyDown('w', baseState);
      expect(result.moveLeft).toBe(false);
      expect(result.moveRight).toBe(false);
      expect(result.shouldJump).toBe(false);
    });
  });

  describe('processKeyUp', () => {
    it('should set moveLeft to false on ArrowLeft release', () => {
      const state = { moveLeft: true, moveRight: false };
      const result = processKeyUp('ArrowLeft', state);
      expect(result.moveLeft).toBe(false);
    });

    it('should set moveRight to false on ArrowRight release', () => {
      const state = { moveLeft: false, moveRight: true };
      const result = processKeyUp('ArrowRight', state);
      expect(result.moveRight).toBe(false);
    });

    it('should not change state for space release', () => {
      const state = { moveLeft: true, moveRight: true };
      const result = processKeyUp(' ', state);
      expect(result.moveLeft).toBe(true);
      expect(result.moveRight).toBe(true);
    });

    it('should not change state for unrecognized key release', () => {
      const state = { moveLeft: true, moveRight: true };
      const result = processKeyUp('Escape', state);
      expect(result.moveLeft).toBe(true);
      expect(result.moveRight).toBe(true);
    });
  });
});
