import { CONFIG } from '../config.js';
import { state } from '../state.js';

export function hasCollision() {
  for (const o of state.obstacles) {
    const isBelowCeiling = state.ballY + CONFIG.ballRadius > 0;
    const isPastLeftEdge = CONFIG.ballX + CONFIG.ballRadius > o.x;
    const isBeforeRightEdge = CONFIG.ballX - CONFIG.ballRadius < o.x + CONFIG.wallWidth;
    const hitsTopWall = state.ballY - CONFIG.ballRadius < o.gapY;
    const hitsBottomWall = state.ballY + CONFIG.ballRadius > o.gapY + CONFIG.gapHeight;

    if (
      isBelowCeiling &&
      isPastLeftEdge &&
      isBeforeRightEdge &&
      (hitsTopWall || hitsBottomWall)
    ) {
      return true;
    }
  }

  return false;
}