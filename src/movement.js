/**
 * Movement module for character position calculations with bounds checking.
 */

export const DEFAULT_SPEED = 3;

/**
 * Move character left with boundary checking.
 * @param {number} x - current x position
 * @param {number} speed - movement speed per tick
 * @param {number} minX - minimum x boundary (default 0)
 * @returns {number} new x position
 */
export function moveLeft(x, speed, minX = 0) {
  const newX = x - speed;
  return newX > minX ? newX : minX;
}

/**
 * Move character right with boundary checking.
 * @param {number} x - current x position
 * @param {number} speed - movement speed per tick
 * @param {number} maxX - maximum x boundary (canvas width - sprite width)
 * @returns {number} new x position
 */
export function moveRight(x, speed, maxX) {
  const newX = x + speed;
  return newX < maxX ? newX : maxX;
}

/**
 * Clamp a value between min and max.
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function clamp(value, min, max) {
  if (value < min) return min;
  if (value > max) return max;
  return value;
}
