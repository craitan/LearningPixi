import { Application, Text } from "pixi.js";
import { fromEvent } from "rxjs";

import { createKeyStream } from "./utils/input.js";
import {
  JUMP_POWER,
  MOVE_SPEED,
  getGroundY,
  clampX,
  applyJumpPhysics,
} from "./utils/physics.js";
import { createSprite, updateSpriteTexture } from "./utils/sprite.js";

(async () => {
  const app = new Application();

  await app.init({
    background: "#1099bb",
    resizeTo: window,
    backgroundAlpha: 1,
  });

  app.canvas.style.position = "absolute";

  const text = new Text({ text: "Itsumi Mario" });

  let currentPicture = "/imgs/mario_right.png";
  const groundY = getGroundY(app.canvas, { height: 55 });
  const superMario = await createSprite(currentPicture, {
    width: 40,
    height: 55,
    x: 100,
    y: groundY,
  });

  app.stage.addChild(text);
  app.stage.addChild(superMario);

  let moveLeft = false;
  let moveRight = false;
  let jumpState = { speed: 0, active: false };

  const click$ = fromEvent(document, "click");
  click$.subscribe((event) => {
    console.log(`X: ${event.clientX}, Y: ${event.clientY}`);
  });

  // Shared key-stream utility replaces duplicated filter+map pipelines
  const MOVE_KEYS = ["ArrowLeft", "ArrowRight"];
  const JUMP_KEYS = [" "];

  createKeyStream("keydown", [...MOVE_KEYS, ...JUMP_KEYS], () => true).subscribe(
    (key) => {
      if (key === "ArrowLeft") moveLeft = true;
      else if (key === "ArrowRight") moveRight = true;
      else if (key === " " && !jumpState.active) {
        jumpState = { speed: JUMP_POWER, active: true };
      }
    }
  );

  createKeyStream("keyup", MOVE_KEYS).subscribe((key) => {
    if (key === "ArrowLeft") moveLeft = false;
    else if (key === "ArrowRight") moveRight = false;
  });

  app.ticker.add(async () => {
    // Horizontal movement with shared boundary clamping
    let newX = superMario.x;
    if (moveLeft) newX -= MOVE_SPEED;
    else if (moveRight) newX += MOVE_SPEED;
    superMario.x = clampX(newX, superMario.width, app.canvas.width);

    // Jump physics via shared utility
    if (jumpState.active) {
      jumpState = applyJumpPhysics(
        superMario,
        jumpState,
        getGroundY(app.canvas, superMario)
      );
    } else {
      await updateSpriteTexture(superMario, currentPicture);
    }
  });

  document.body.appendChild(app.canvas);
})();
