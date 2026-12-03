import { GAME_SETTINGS } from "../config/gameConfig.js";

export class ScoreSystem {
    constructor() {
        this.reset();
    }

    reset() {
        this.score = 0;
        this.lives = GAME_SETTINGS.startLives;
        this.levelIndex = 0;
    }

    addScore(points) {
        this.score += points;
        this.saveHighScore();
    }

    loseLife() {
        this.lives = Math.max(0, this.lives - 1);
        return this.lives;
    }

    getHighScore() {
        return parseInt(localStorage.getItem(GAME_SETTINGS.highScoreKey) || "0", 10);
    }

    saveHighScore() {
        if (this.score > this.getHighScore()) {
            localStorage.setItem(GAME_SETTINGS.highScoreKey, this.score.toString());
        }
    }
}
