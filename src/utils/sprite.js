import { Assets, Sprite } from "pixi.js";

/**
 * Loads a texture and creates a positioned Sprite in one step.
 * Centralises the texture-load → Sprite.from → assign-properties flow
 * that was done inline in index.js.
 *
 * @param {string} imagePath - Path to the image asset
 * @param {{ width: number, height: number, x: number, y: number }} props
 * @returns {Promise<import("pixi.js").Sprite>}
 */
export async function createSprite(imagePath, props) {
  const texture = await Assets.load(imagePath);
  const sprite = Sprite.from(texture);
  Object.assign(sprite, props);
  return sprite;
}

/**
 * Loads a texture from a path and applies it to an existing sprite.
 * Replaces the duplicated `Assets.load` + `sprite.texture = ...` calls.
 *
 * @param {import("pixi.js").Sprite} sprite
 * @param {string} imagePath
 */
export async function updateSpriteTexture(sprite, imagePath) {
  const texture = await Assets.load(imagePath);
  sprite.texture = texture;
}
