import { state } from '../state.js';
import { updatePlayer, drawPlayer } from './player.js';
import {
  resetObstacles,
  updateObstacles,
  drawObstacles,
} from './obstacles.js';
import { hasCollision } from './collision.js';
import { getNormalizedEyeLevel } from '../calibration/calibration.js';
import {
  updateHUD,
  gameOverUI,
  setText,
} from '../ui/ui.js';

export function startGame() {
  Object.assign(state, {
    gameStarted: true,
    gameOver: false,
    score: 0,
    ballY: state.canvas.height / 2,
    targetBallY: state.canvas.height / 2,
  });

  resetObstacles();

  document.getElementById('restartButton').hidden = true;

  setText('gameStatus', 'Game running');
}

export function stopGame() {
  state.gameStarted = false;
  state.gameOver = false;
  state.score = 0;

  resetObstacles();
}

export function initializeGame(canvas) {
  state.canvas = canvas;
  state.ctx = canvas.getContext('2d');

  state.ballY = canvas.height / 2;
  state.targetBallY = state.ballY;

  requestAnimationFrame(frame);
}

function frame(t) {
  requestAnimationFrame(frame);

  const dt = state.lastFrameTime
    ? Math.min((t - state.lastFrameTime) / 1000, 0.05)
    : 0;

  state.lastFrameTime = t;

  const ctx = state.ctx;

  ctx.clearRect(0, 0, state.canvas.width, state.canvas.height);

  const normalizedPosition = getNormalizedEyeLevel();

  // Check which tracking system is active
  const targetDetected =
    state.controlMode === 'eye'
      ? state.faceDetected
      : state.handDetected;

  if (state.gameStarted && !state.gameOver) {
    if (targetDetected && normalizedPosition !== null) {
      // Move ball using selected control
      updatePlayer(dt, normalizedPosition);

      updateObstacles(dt);

      if (hasCollision()) {
        state.gameOver = true;
        gameOverUI();
      }
    } else {
      setText(
        'gameStatus',
        state.controlMode === 'eye'
          ? 'Face not detected — show your face to continue'
          : 'Hand not detected — show your index finger to continue'
      );
    }
  }

  drawObstacles();
  drawPlayer();

  updateHUD(
    state.score,
    state.controlMode === 'eye' ? state.eyeLevel : state.fingerY,
    normalizedPosition,
    state.controlMode
  );
}