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
        const safePoints = Number(points);
        if (!Number.isFinite(safePoints)) return;
        this.score = Math.max(0, this.score + safePoints);
        this.saveHighScore();
    }

    loseLife() {
        this.lives = Math.max(0, this.lives - 1);
        return this.lives;
    }

    addLife() {
        this.lives = Math.min(9, this.lives + 1);
    }

    restoreFullLives() {
        this.lives = Math.max(this.lives, GAME_SETTINGS.startLives);
    }

    getHighScore() {
        try {
            const score = Number.parseInt(localStorage.getItem(GAME_SETTINGS.highScoreKey) || "0", 10);
            return Number.isFinite(score) ? Math.max(0, score) : 0;
        } catch {
            return 0;
        }
    }

    saveHighScore() {
        if (this.score <= this.getHighScore()) return;
        try {
            localStorage.setItem(GAME_SETTINGS.highScoreKey, String(this.score));
        } catch {
            // The game remains playable when browser storage is disabled.
        }
    }

    getLeaderboard() {
        try {
            const parsed = JSON.parse(localStorage.getItem(GAME_SETTINGS.leaderboardKey) || "[]");
            return Array.isArray(parsed)
                ? parsed.filter((entry) => entry && Number.isFinite(Number(entry.score)))
                : [];
        } catch {
            return [];
        }
    }

    recordRunToLeaderboard(tag = "DHBW-Dev") {
        const board = this.getLeaderboard();
        board.push({
            tag: String(tag).slice(0, 18),
            score: this.score,
            date: new Date().toLocaleDateString("de-DE")
        });
        board.sort((a, b) => Number(b.score) - Number(a.score));
        const top5 = board.slice(0, 5);

        try {
            localStorage.setItem(GAME_SETTINGS.leaderboardKey, JSON.stringify(top5));
        } catch {
            // Ignore storage quota/privacy errors; return the in-memory result.
        }
        return top5;
    }
}
