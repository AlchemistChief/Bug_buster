import { GAME_SETTINGS } from "../config/gameConfig.js";

export class ScoreSystem {
    constructor() {
        this.reset();
    }

    reset() {
        this.score = 0;
        this.lives = GAME_SETTINGS.startLives;
        this.levelIndex = 0;
        this.coffeesCollected = 0;
        this.bugsDefeated = 0;
    }

    addScore(points) {
        this.score += points;
        this.saveHighScore();
    }

    loseLife() {
        this.lives = Math.max(0, this.lives - 1);
        return this.lives;
    }

    addLife() {
        this.lives += 1;
    }

    restoreFullLives() {
        this.lives = Math.max(this.lives, GAME_SETTINGS.startLives);
    }

    getHighScore() {
        return parseInt(localStorage.getItem(GAME_SETTINGS.highScoreKey) || "0", 10);
    }

    saveHighScore() {
        if (this.score > this.getHighScore()) {
            localStorage.setItem(GAME_SETTINGS.highScoreKey, this.score.toString());
        }
    }

    // Top-5 Leaderboard im LocalStorage
    getLeaderboard() {
        try {
            return JSON.parse(localStorage.getItem(GAME_SETTINGS.leaderboardKey) || "[]");
        } catch {
            return [];
        }
    }

    recordRunToLeaderboard(tag = "DHBW-Dev") {
        const board = this.getLeaderboard();
        const dateStr = new Date().toLocaleDateString("de-DE");
        board.push({ tag, score: this.score, date: dateStr });
        board.sort((a, b) => b.score - a.score);
        const top5 = board.slice(0, 5);
        localStorage.setItem(GAME_SETTINGS.leaderboardKey, JSON.stringify(top5));
        return top5;
    }
}
