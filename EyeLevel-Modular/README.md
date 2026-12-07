# 👁️ EyeLevel

### Control the game with your head. No keyboard. No controller. Just you.

**EyeLevel** is a webcam-based arcade game that uses real-time facial landmark detection to control a player's movement through head positioning.

The player controls a ball vertically by moving their head up and down in front of a webcam. The objective is to navigate through moving obstacles, avoid collisions and achieve the highest possible score.

---

## 🎮 Features

- **Webcam-Based Controls:** Control the player using real-time head movements.
- **Face Tracking:** Uses MediaPipe Face Landmarker to detect facial landmarks.
- **Personalized Calibration:** Capture TOP and BOTTOM head positions before starting the game.
- **Real-Time Movement:** Maps detected head positions to the player's vertical movement.
- **Smooth Controls:** Applies movement smoothing for a more natural gaming experience.
- **Dynamic Obstacles:** Randomly generated walls with gaps move across the screen.
- **Collision Detection:** Detects collisions between the player and obstacles.
- **Scoring System:** Earn points by successfully passing obstacles.
- **Increasing Difficulty:** Game speed increases as the score increases.
- **Restart System:** Restart the game after a collision.
- **Responsive Interface:** Adapts the layout to laptop, tablet and mobile displays.
- **Live Camera Preview:** Keep the webcam feed visible alongside the game.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layout |
| JavaScript (ES Modules) | Game logic and modular architecture |
| HTML5 Canvas | Game rendering |
| MediaPipe Face Landmarker | Facial landmark detection |
| WebRTC / getUserMedia | Webcam access |
| Browser APIs | Animation and real-time processing |

---

## 📂 Project Structure

```text
EyeLevel/
│
├── index.html
│
├── css/
│   └── style.css
│
├── js/
│   │
│   ├── main.js
│   ├── config.js
│   ├── state.js
│   │
│   ├── camera/
│   │   └── camera.js
│   │
│   ├── face/
│   │   └── faceTracker.js
│   │
│   ├── calibration/
│   │   └── calibration.js
│   │
│   ├── game/
│   │   ├── game.js
│   │   ├── player.js
│   │   ├── obstacles.js
│   │   └── collision.js
│   │
│   └── ui/
│       └── ui.js
│
└── README.md
```

### File Responsibilities

| File | Responsibility |
|---|---|
| `index.html` | Main application structure |
| `style.css` | Styling and responsive layout |
| `main.js` | Initializes and integrates all modules |
| `config.js` | Game configuration and constants |
| `state.js` | Shared application and game state |
| `camera.js` | Webcam initialization and video stream |
| `faceTracker.js` | MediaPipe initialization and facial landmark detection |
| `calibration.js` | TOP/BOTTOM calibration and normalized head-position calculation |
| `game.js` | Main game loop and game lifecycle |
| `player.js` | Player movement and rendering |
| `obstacles.js` | Obstacle generation, movement and scoring |
| `collision.js` | Player-obstacle collision detection |
| `ui.js` | UI updates, status messages and game controls |

---

## ⚙️ How It Works

### 1. Webcam Initialization

The application requests webcam permission using the browser's `getUserMedia()` API.

The live camera feed is displayed on the screen.

### 2. Face Detection

MediaPipe Face Landmarker detects facial landmarks from the webcam feed.

The application uses the following eye-region landmarks:

```javascript
[159, 145, 386, 374]
```

Their average vertical coordinate is used as the player's head-position measurement.

### 3. Calibration

Before starting the game, the player captures two reference positions.

- **TOP Position:** Normal upright head position.
- **BOTTOM Position:** Lowered head position.

The application collects multiple samples and calculates the average for each position.

These reference values are used to normalize subsequent head movements.

### 4. Player Movement

The normalized head position is mapped to the player's vertical position on the game canvas.

Movement smoothing helps reduce sudden changes in the player's position.

### 5. Obstacle Generation

Walls with randomly positioned gaps are generated and move from right to left.

The player must position the ball inside the gaps to avoid collisions.

### 6. Scoring and Difficulty

The score increases whenever the player successfully passes an obstacle.

As the score increases, obstacle speed also increases, making the game progressively more challenging.

### 7. Collision and Restart

If the ball collides with an obstacle:

- The game stops.
- A Game Over state is triggered.
- A Restart button appears in the centre of the game screen.
- The player can restart without repeating calibration.

---

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Google Chrome recommended).
- A working webcam.
- Internet connection for loading MediaPipe resources from the CDN.
- Python installed (for running a local development server).

### Installation

**1. Clone the repository**

```bash
git clone <YOUR_REPOSITORY_URL>
```

**2. Navigate to the project directory**

```bash
cd EyeLevel
```

**3. Start the local server**

```bash
py -m http.server 8000
```

**4. Open the application**

Visit:

```text
http://localhost:8000
```

**5. Allow webcam access**

Grant camera permission when prompted by the browser.

**6. Complete calibration**

- Capture your TOP head position.
- Capture your BOTTOM head position.
- Start playing!

> Note: Do not open `index.html` directly using the file protocol. Run the project through localhost or a secure HTTPS connection.

---

## 🎯 Objective

Navigate the ball through as many obstacles as possible without colliding with the walls.

Use your head movements to control the ball:

- Move your head upward to move the ball upward.
- Lower your head to move the ball downward.

Avoid obstacles, increase your score and challenge yourself to beat your previous record!

---

## 🔮 Future Improvements

Potential features for future development:

- Difficulty selection.
- High-score tracking and leaderboard.
- Sound effects and background music.
- Pause and resume functionality.
- Improved calibration feedback.
- Customizable player appearance.
- Additional obstacle types.
- Performance optimization for low-end devices.

---

## 👨‍💻 Project

**Project Name:** EyeLevel  
**Category:** Computer Vision | Web Development | Interactive Gaming

Built using JavaScript, HTML5 Canvas and MediaPipe Face Landmarker.

---

*Move your head. Control the game. See how far you can go.*