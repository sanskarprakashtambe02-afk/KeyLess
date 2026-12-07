import { CONFIG } from '../config.js';
import { state } from '../state.js';

export function updatePlayer(dt, normalizedEyeLevel) {
  if (normalizedEyeLevel !== null) {
    const playableHeight = state.canvas.height - 2 * CONFIG.ballRadius;
    state.targetBallY = CONFIG.ballRadius + normalizedEyeLevel * playableHeight;
  }

  const smoothingFactor = 1 - Math.exp(-CONFIG.smoothingSpeed * dt);
  state.ballY += (state.targetBallY - state.ballY) * smoothingFactor;

  state.ballY = Math.max(
    CONFIG.ballRadius,
    Math.min(state.canvas.height - CONFIG.ballRadius, state.ballY)
  );
}

export function drawPlayer() {
  const ctx = state.ctx;

  ctx.beginPath();
  ctx.arc(CONFIG.ballX, state.ballY, CONFIG.ballRadius, 0, Math.PI * 2);
  ctx.fillStyle = '#79e0c3';
  ctx.shadowColor = '#79e0c3';
  ctx.shadowBlur = 14;
  ctx.fill();
  ctx.shadowBlur = 0;
}