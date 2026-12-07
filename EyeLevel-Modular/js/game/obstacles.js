import { CONFIG } from '../config.js';
import { state } from '../state.js';

export function resetObstacles() {
  state.obstacles = [];
  state.wallSpeed = CONFIG.initialWallSpeed;
  state.spawnInterval = CONFIG.initialSpawnInterval;
  state.spawnTimer = 0;
}

export function updateObstacles(dt) {
  state.spawnTimer += dt;

  // Spawn new walls
  if (state.spawnTimer >= state.spawnInterval) {
    state.spawnTimer = 0;

    const maxGapY =
      state.canvas.height - CONFIG.gapHeight - 2 * CONFIG.minGapY;

    state.obstacles.push({
      x: state.canvas.width,
      gapY: CONFIG.minGapY + Math.random() * maxGapY,
      scored: false,
    });
  }

  // Move walls and check scoring
  for (const o of state.obstacles) {
    o.x -= state.wallSpeed * dt;

    // Player successfully passes a wall
    if (!o.scored && o.x + CONFIG.wallWidth < CONFIG.ballX) {
      o.scored = true;
      state.score++;

      // Increase speed after every 4 walls
      if (state.score % CONFIG.wallsPerSpeedIncrease === 0) {
        const increases = Math.floor(
          state.score / CONFIG.wallsPerSpeedIncrease
        );

        const multiplier = Math.min(
          Math.pow(CONFIG.speedIncreaseFactor, increases),
          CONFIG.maxSpeedMultiplier
        );

        state.wallSpeed = Math.min(
          CONFIG.initialWallSpeed * multiplier,
          CONFIG.initialWallSpeed * CONFIG.maxSpeedMultiplier
        );

        console.log(
          `Difficulty increased! Walls: ${state.score}, Speed: ${Math.round(multiplier * 100)}%`
        );
      }
    }
  }

  // Remove walls that leave the screen
  state.obstacles = state.obstacles.filter(
    (o) => o.x + CONFIG.wallWidth > 0
  );
}

export function drawObstacles() {
  const ctx = state.ctx;
  ctx.fillStyle = '#a5b4fc';

  for (const o of state.obstacles) {
    ctx.fillRect(o.x, 0, CONFIG.wallWidth, o.gapY);

    const bottomY = o.gapY + CONFIG.gapHeight;

    ctx.fillRect(
      o.x,
      bottomY,
      CONFIG.wallWidth,
      state.canvas.height - bottomY
    );
  }
}