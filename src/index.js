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

import { applyGravity, DEFAULT_GRAVITY, DEFAULT_JUMP_POWER } from './physics.js';
import { moveLeft as calcMoveLeft, moveRight as calcMoveRight, DEFAULT_SPEED } from './movement.js';
import { isGameKey, processKeyDown, processKeyUp } from './input.js';

(async () => {
  const app = new Application();

  await app.init({
    background: "#1099bb",
    resizeTo: window,
    backgroundAlpha: 1,
  });

  app.canvas.style.position = "absolute";

  const text = new Text({
    text: "Itsumi Mario",
  });

  let currentPicture = "/imgs/mario_right.png";
  const texture = await Assets.load(currentPicture);

  const superMario = Sprite.from(texture);
  Object.assign(superMario, {
    width: 40,
    height: 55,
    x: 100,
    y: app.canvas.height - 55,
  });

  app.stage.addChild(text);
  app.stage.addChild(superMario);

  let state = {
    moveLeft: false,
    moveRight: false,
    isJumping: false,
    jumpSpeed: 0,
  };

  const click$ = fromEvent(document, "click");

  click$.subscribe((event) => {
    console.log(`X: ${event.clientX}, Y: ${event.clientY}`);
  });

  const keydown$ = fromEvent(document, "keydown");
  const keyup$ = fromEvent(document, "keyup");

  keydown$
  .pipe(
    filter(event => isGameKey(event.key) && !(event.key === ' ' && state.isJumping)),
    map(event => event.key)
  )
  .subscribe((key) => {
    const result = processKeyDown(key, state);
    state.moveLeft = result.moveLeft;
    state.moveRight = result.moveRight;
    if (result.shouldJump) {
      state.jumpSpeed = DEFAULT_JUMP_POWER;
      state.isJumping = true;
    }
  });

  keyup$
  .pipe(
    filter(event => isGameKey(event.key)),
    map(event => event.key)
  )
  .subscribe((key) => {
    const result = processKeyUp(key, state);
    state.moveLeft = result.moveLeft;
    state.moveRight = result.moveRight;
  });

  app.ticker.add(async () => {
    const maxX = app.canvas.width - superMario.width;
    if (state.moveLeft) {
      superMario.x = calcMoveLeft(superMario.x, DEFAULT_SPEED);
    } else if (state.moveRight) {
      superMario.x = calcMoveRight(superMario.x, DEFAULT_SPEED, maxX);
    }

    if (state.isJumping) {
      const groundY = app.canvas.height - superMario.height;
      const physics = applyGravity(superMario.y, state.jumpSpeed, DEFAULT_GRAVITY, groundY);
      superMario.y = physics.y;
      state.jumpSpeed = physics.jumpSpeed;
      state.isJumping = physics.isJumping;
    } else {
      const texture = await Assets.load(currentPicture);
      superMario.texture = texture;
    }
  });

  document.body.appendChild(app.canvas);
})();
