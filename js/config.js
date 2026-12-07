export const CONFIG = {
  ballX: 150,
  ballRadius: 18,
  wallWidth: 58,
  gapHeight: 155,

  // Initial difficulty
  initialWallSpeed: 200,
  initialSpawnInterval: 2,

  // Progressive difficulty
  wallsPerSpeedIncrease: 4,
  speedIncreaseFactor: 1.10,
  maxSpeedMultiplier: 1.8,

  // Other settings
  smoothingSpeed: 10,
  minGapY: 20,
  maxWallSpeed: 350,
  minSpawnInterval: 1.25,
  calibrationSamples: 45,
};