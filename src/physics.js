/**
 * Physics module for jump/gravity calculations.
 */

export const DEFAULT_GRAVITY = 0.5;
export const DEFAULT_JUMP_POWER = -10;

/**
 * Compute new vertical position and speed after one tick of jump physics.
 * @param {number} y - current y position
 * @param {number} jumpSpeed - current vertical speed (negative = up)
 * @param {number} gravity - gravity acceleration per tick
 * @param {number} groundY - y coordinate of the ground (bottom boundary)
 * @returns {{ y: number, jumpSpeed: number, isJumping: boolean }}
 */
export function applyGravity(y, jumpSpeed, gravity, groundY) {
  const newY = y + jumpSpeed;
  const newSpeed = jumpSpeed + gravity;

  if (newY >= groundY) {
    return { y: groundY, jumpSpeed: 0, isJumping: false };
  }

  return { y: newY, jumpSpeed: newSpeed, isJumping: true };
}

/**
 * Initiate a jump if not already jumping.
 * @param {boolean} isJumping - whether the character is currently mid-jump
 * @param {number} jumpPower - initial jump speed (negative = upward)
 * @returns {{ jumpSpeed: number, isJumping: boolean }}
 */
export function initiateJump(isJumping, jumpPower) {
  if (isJumping) {
    return { jumpSpeed: 0, isJumping: true };
  }
  return { jumpSpeed: jumpPower, isJumping: true };
}
