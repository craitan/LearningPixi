/**
 * Input module for keyboard event processing.
 */

export const KEYS = {
  LEFT: 'ArrowLeft',
  RIGHT: 'ArrowRight',
  JUMP: ' ',
};

/**
 * Determine whether a key event is a recognized game input.
 * @param {string} key - the event.key value
 * @returns {boolean}
 */
export function isGameKey(key) {
  return key === KEYS.LEFT || key === KEYS.RIGHT || key === KEYS.JUMP;
}

/**
 * Process a keydown event and return updated movement state.
 * @param {string} key - the event.key value
 * @param {{ moveLeft: boolean, moveRight: boolean, isJumping: boolean }} state
 * @returns {{ moveLeft: boolean, moveRight: boolean, shouldJump: boolean }}
 */
export function processKeyDown(key, state) {
  const result = {
    moveLeft: state.moveLeft,
    moveRight: state.moveRight,
    shouldJump: false,
  };

  if (key === KEYS.LEFT) {
    result.moveLeft = true;
  } else if (key === KEYS.RIGHT) {
    result.moveRight = true;
  } else if (key === KEYS.JUMP && !state.isJumping) {
    result.shouldJump = true;
  }

  return result;
}

/**
 * Process a keyup event and return updated movement state.
 * @param {string} key - the event.key value
 * @param {{ moveLeft: boolean, moveRight: boolean }} state
 * @returns {{ moveLeft: boolean, moveRight: boolean }}
 */
export function processKeyUp(key, state) {
  const result = {
    moveLeft: state.moveLeft,
    moveRight: state.moveRight,
  };

  if (key === KEYS.LEFT) {
    result.moveLeft = false;
  } else if (key === KEYS.RIGHT) {
    result.moveRight = false;
  }

  return result;
}
