import { describe, it, expect } from 'vitest';
import {
  applyGravity,
  initiateJump,
  DEFAULT_GRAVITY,
  DEFAULT_JUMP_POWER,
} from '../physics.js';

describe('physics', () => {
  describe('applyGravity', () => {
    it('should move character upward when jumpSpeed is negative', () => {
      const result = applyGravity(300, -10, 0.5, 500);
      expect(result.y).toBe(290);
      expect(result.jumpSpeed).toBe(-9.5);
      expect(result.isJumping).toBe(true);
    });

    it('should accelerate downward each tick due to gravity', () => {
      const tick1 = applyGravity(300, -5, 0.5, 500);
      const tick2 = applyGravity(tick1.y, tick1.jumpSpeed, 0.5, 500);
      expect(tick2.jumpSpeed).toBeGreaterThan(tick1.jumpSpeed);
    });

    it('should land on ground when y reaches groundY', () => {
      const result = applyGravity(498, 5, 0.5, 500);
      expect(result.y).toBe(500);
      expect(result.jumpSpeed).toBe(0);
      expect(result.isJumping).toBe(false);
    });

    it('should land on ground when y exactly equals groundY', () => {
      const result = applyGravity(495, 5, 0.5, 500);
      expect(result.y).toBe(500);
      expect(result.isJumping).toBe(false);
    });

    it('should continue jumping when above ground', () => {
      const result = applyGravity(200, 2, 0.5, 500);
      expect(result.y).toBe(202);
      expect(result.jumpSpeed).toBe(2.5);
      expect(result.isJumping).toBe(true);
    });

    it('should handle zero gravity (no acceleration)', () => {
      const result = applyGravity(200, -5, 0, 500);
      expect(result.y).toBe(195);
      expect(result.jumpSpeed).toBe(-5);
      expect(result.isJumping).toBe(true);
    });
  });

  describe('initiateJump', () => {
    it('should start a jump when not already jumping', () => {
      const result = initiateJump(false, DEFAULT_JUMP_POWER);
      expect(result.jumpSpeed).toBe(DEFAULT_JUMP_POWER);
      expect(result.isJumping).toBe(true);
    });

    it('should not re-jump when already jumping', () => {
      const result = initiateJump(true, DEFAULT_JUMP_POWER);
      expect(result.jumpSpeed).toBe(0);
      expect(result.isJumping).toBe(true);
    });
  });

  describe('constants', () => {
    it('should export sensible defaults', () => {
      expect(DEFAULT_GRAVITY).toBe(0.5);
      expect(DEFAULT_JUMP_POWER).toBe(-10);
    });
  });
});
