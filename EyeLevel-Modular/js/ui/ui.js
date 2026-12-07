// ==========================================
// EYELEVEL - UI MANAGEMENT
// ==========================================


// ==========================================
// GENERAL DOM HELPER
// ==========================================

export function setText(id, text) {
    const element = document.getElementById(id);

    if (element) {
        element.textContent = text;
    }
}


// ==========================================
// SCORE AND GAME HUD
// ==========================================

export function updateHUD(score, position, normalized, controlMode = "eye") {

    setText("scoreValue", score);

    // Update position label according to selected control
    setText(
        "positionLabel",
        controlMode === "eye" ? "Eye level:" : "Finger position:"
    );

    setText(
        "eyeLevelValue",
        position === null ? "—" : position.toFixed(3)
    );

    setText(
        "normalizedValue",
        normalized === null ? "—" : normalized.toFixed(2)
    );
}


// ==========================================
// CAMERA STATUS
// ==========================================

export function setCameraStatus(message) {
    setText("cameraStatus", message);
}


// ==========================================
// TRACKING STATUS
// ==========================================

export function setFaceStatus(message) {
    setText("faceStatus", message);
}


// ==========================================
// CALIBRATION STATUS
// ==========================================

export function setCalibrationStatus(message) {
    setText("calibrationStatus", message);
}


// ==========================================
// GAME STATUS
// ==========================================

export function setGameStatus(message) {
    setText("gameStatus", message);
}


// ==========================================
// GAME SCREEN
// ==========================================

export function showGame() {

    // Keep webcam and calibration panel visible
    document.getElementById("setupPanel").hidden = false;

    // Show recalibration option during gameplay
    document.getElementById("recalibrateButton").hidden = false;

    // Hide restart until game over
    document.getElementById("restartButton").hidden = true;

    setGameStatus("Game running");
}


// ==========================================
// SETUP SCREEN
// ==========================================

export function showSetup() {

    document.getElementById("setupPanel").hidden = false;

    document.getElementById("restartButton").hidden = true;

    document.getElementById("recalibrateButton").hidden = true;

    setGameStatus("Complete calibration to begin.");
}


// ==========================================
// GAME OVER SCREEN
// ==========================================

export function gameOverUI() {

    document.getElementById("restartButton").hidden = false;

    document.getElementById("recalibrateButton").hidden = false;

    setGameStatus("GAME OVER!");
}


// ==========================================
// CALIBRATION BUTTON STATES
// ==========================================

export function enableBottomCalibration() {
    document.getElementById("captureBottomButton").disabled = false;
}


export function enableStartGame() {
    document.getElementById("startGameButton").disabled = false;
}


export function disableStartGame() {
    document.getElementById("startGameButton").disabled = true;
}