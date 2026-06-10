export const GRAVITY = 0.5;
export const JUMP_POWER = -10;
export const MOVE_SPEED = 3;

/**
 * Returns the Y coordinate that places a sprite on the ground (bottom of the canvas).
 * Replaces the repeated `canvas.height - sprite.height` calculation.
 *
 * @param {HTMLCanvasElement} canvas
 * @param {{ height: number }} sprite
 * @returns {number}
 */
export function getGroundY(canvas, sprite) {
  return canvas.height - sprite.height;
}

/**
 * Clamps a sprite's X position within the horizontal canvas bounds.
 * Replaces the inline left/right boundary checks in the game loop.
 *
 * @param {number} x - Proposed x position
 * @param {number} spriteWidth
 * @param {number} canvasWidth
 * @returns {number} Clamped x
 */
export function clampX(x, spriteWidth, canvasWidth) {
  return Math.max(0, Math.min(x, canvasWidth - spriteWidth));
}

/**
 * Applies one tick of jump physics: updates y and velocity,
 * and lands the sprite when it reaches the ground.
 *
 * @param {{ y: number }} sprite
 * @param {{ speed: number, active: boolean }} jumpState
 * @param {number} groundY
 * @returns {{ speed: number, active: boolean }} Updated jump state
 */
export function applyJumpPhysics(sprite, jumpState, groundY) {
  sprite.y += jumpState.speed;
  const newSpeed = jumpState.speed + GRAVITY;

  if (sprite.y >= groundY) {
    sprite.y = groundY;
    return { speed: 0, active: false };
  }

  return { speed: newSpeed, active: true };
}
