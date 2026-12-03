import { QuizSystem } from "../systems/QuizSystem.js";
import { GAME_SETTINGS } from "../config/gameConfig.js";
import { LEVELS } from "../data/levels.js";

export class QuizScene extends Phaser.Scene {
    constructor() {
        super("QuizScene");
    }

    init(data) {
        this.quizSystem = new QuizSystem(data.quizData);
    }

    create() {
        const { width, height } = this.scale;
        const scoreSystem = this.registry.get("scoreSystem");

        this.add.rectangle(width / 2, height / 2, width, height, 0x11111b, 0.85);
        this.add.rectangle(width / 2, height / 2, 620, 360, 0x181825)
            .setStrokeStyle(2, 0xa6e3a1);

        this.add.text(width / 2, 75, "⚠️ COMPILER ERROR GEFUNDEN!", {
            fontFamily: "Courier New",
            fontSize: "22px",
            color: "#a6e3a1",
            fontStyle: "bold"
        }).setOrigin(0.5);

        this.add.text(width / 2, 110, this.quizSystem.quizData.question, {
            fontFamily: "Courier New",
            fontSize: "14px",
            color: "#cdd6f4"
        }).setOrigin(0.5);

        this.add.text(width / 2, 175, this.quizSystem.quizData.code, {
            fontFamily: "Courier New",
            fontSize: "14px",
            color: "#f9e2af",
            backgroundColor: "#11111b",
            padding: { x: 14, y: 10 }
        }).setOrigin(0.5);

        const feedbackText = this.add.text(width / 2, 390, "", {
            fontFamily: "Courier New",
            fontSize: "13px",
            color: "#f38ba8"
        }).setOrigin(0.5);

        this.quizSystem.quizData.options.forEach((opt, idx) => {
            const btn = this.add.text(width / 2, 245 + idx * 42, `> ${opt.text}`, {
                fontFamily: "Courier New",
                fontSize: "13px",
                color: "#cdd6f4",
                backgroundColor: "#313244",
                padding: { x: 12, y: 8 },
                fixedWidth: 550
            }).setOrigin(0.5).setInteractive({ useHandCursor: true });

            btn.on("pointerover", () => btn.setStyle({ backgroundColor: "#45475a" }));
            btn.on("pointerout", () => btn.setStyle({ backgroundColor: "#313244" }));

            btn.on("pointerdown", () => {
                const result = this.quizSystem.checkAnswer(idx);
                if (result.correct) {
                    scoreSystem.addScore(GAME_SETTINGS.quizBonus);
                    scoreSystem.levelIndex++;

                    this.scene.stop("QuizScene");
                    this.scene.stop("GameScene");

                    if (scoreSystem.levelIndex >= LEVELS.length) {
                        this.scene.start("GameOverScene", { won: true });
                    } else {
                        this.scene.start("GameScene");
                    }
                } else {
                    feedbackText.setText(result.message);
                }
            });
        });
    }
}
