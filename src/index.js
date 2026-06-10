import gsap from "gsap";

import {
  Application,
  Graphics,
  Text,
  TextStyle,
  Assets,
  Sprite,
} from "pixi.js";
import { fromEvent } from "rxjs";
import { filter, map } from 'rxjs/operators';

function handleError(context, error) {
  console.error(`[${context}]`, error);
}

(async () => {
  const app = new Application();

  try {
    await app.init({
      background: "#1099bb",
      resizeTo: window,
      backgroundAlpha: 1,
    });
  } catch (error) {
    handleError("App initialization failed", error);
    return;
  }

  app.canvas.style.position = "absolute";

  const text = new Text({
    text: "Itsumi Mario",
  });

  let currentPicture = "/imgs/mario_right.png";
  let texture;
  try {
    texture = await Assets.load(currentPicture);
  } catch (error) {
    handleError("Failed to load initial sprite", error);
    return;
  }

  const superMario = Sprite.from(texture);
  Object.assign(superMario, {
    width: 40,
    height: 55,
    x: 100,
    y: app.canvas.height - 55,
  });

  app.stage.addChild(text);
  app.stage.addChild(superMario);

  let moveLeft = false;
  let moveRight = false;
  let jump = false;
  let isJumping = false;
  let jumpSpeed = 0;
  const gravity = 0.5;
  const jumpPower = -10;

  let cachedTexture = texture;

  const click$ = fromEvent(document, "click");

  click$.subscribe({
    next: (event) => {
      console.log(`X: ${event.clientX}, Y: ${event.clientY}`);
    },
    error: (error) => handleError("Click event stream", error),
  });

  const keydown$ = fromEvent(document, "keydown");
  const keyup$ = fromEvent(document, "keyup");
  keydown$
  .pipe(
    filter(event => event.key === 'ArrowLeft' || event.key === 'ArrowRight' || (event.key === ' ' && !isJumping)),
    map(event => event.key)
  )
  .subscribe({
    next: (key) => {
      if (key === 'ArrowLeft') {
        moveLeft = true;
      } else if (key === 'ArrowRight') {
        moveRight = true;
      } else if (key === ' ' && !isJumping) {
        jumpSpeed = jumpPower;
        isJumping = true;
      }
    },
    error: (error) => handleError("Keydown event stream", error),
  });

  keyup$
  .pipe(
    filter(event => event.key === 'ArrowLeft' || event.key === 'ArrowRight'),
    map(event => event.key)
  ).subscribe({
    next: (key) => {
      if (key === 'ArrowLeft') {
        moveLeft = false;
      } else if (key === 'ArrowRight') {
        moveRight = false;
      } else if (key === ' ') {
        jump = false;
      }
    },
    error: (error) => handleError("Keyup event stream", error),
  });

  Assets.load(currentPicture)
    .then((tex) => { cachedTexture = tex; })
    .catch((error) => handleError("Failed to pre-cache sprite texture", error));

  app.ticker.add(() => {
    if (moveLeft && superMario.x > 0) {
      superMario.x -= 3;
    } else if (
      moveRight &&
      superMario.x < app.canvas.width - superMario.width
    ) {
      superMario.x += 3;
    }

    if (isJumping) {
      superMario.y += jumpSpeed;
      jumpSpeed += gravity;

      if (superMario.y >= app.canvas.height - superMario.height) {
        superMario.y = app.canvas.height - superMario.height;
        isJumping = false;
        jumpSpeed = 0;
      }
    } else {
      superMario.texture = cachedTexture;
    }
  });

  document.body.appendChild(app.canvas);
})().catch((error) => handleError("Unhandled error in main", error));
