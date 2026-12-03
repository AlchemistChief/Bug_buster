import { QuizSystem } from "../systems/QuizSystem.js";
import { GAME_SETTINGS } from "../config/gameConfig.js";
import { LEVELS } from "../data/levels.js";

export class QuizScene extends Phaser.Scene {
    constructor() {
        super("QuizScene");
    }

    init(data) {
        this.answerLocked = false;
        this.quizSystem = new QuizSystem(data.quizData);
    }

    create() {
        const { width, height } = this.scale;
        const scoreSystem = this.registry.get("scoreSystem");
        const soundSystem = this.registry.get("soundSystem");
        const achievementSystem = this.registry.get("achievementSystem");
        const quizData = this.quizSystem.quizData;

        this.add.rectangle(width / 2, height / 2, width, height, 0x11111b, 0.88);
        this.add.rectangle(width / 2, height / 2, 650, 370, 0x181825)
            .setStrokeStyle(2, 0xa6e3a1);

        this.add.text(width / 2, 55, "COMPILER ERROR GEFUNDEN!", {
            fontFamily: "Courier New",
            fontSize: "21px",
            color: "#a6e3a1",
            fontStyle: "bold"
        }).setOrigin(0.5);

        this.add.text(width / 2, 95, quizData.question, {
            fontFamily: "Courier New",
            fontSize: "13px",
            color: "#cdd6f4",
            wordWrap: { width: 580 },
            align: "center"
        }).setOrigin(0.5);

        const codePanel = this.add.text(width / 2, 158, quizData.code, {
            fontFamily: "Courier New",
            fontSize: "12px",
            color: "#f9e2af",
            backgroundColor: "#11111b",
            padding: { x: 14, y: 9 },
            wordWrap: { width: 570 },
            align: "left"
        }).setOrigin(0.5);
        codePanel.setDepth(1);

        const feedbackText = this.add.text(width / 2, height - 33, "", {
            fontFamily: "Courier New",
            fontSize: "12px",
            color: "#f38ba8",
            wordWrap: { width: 580 },
            align: "center"
        }).setOrigin(0.5);

        const options = quizData.options || [];
        const optionStartY = 240;
        const optionGap = options.length > 3 ? 38 : 43;

        options.forEach((option, index) => {
            const button = this.add.text(width / 2, optionStartY + index * optionGap, `> ${option.text}`, {
                fontFamily: "Courier New",
                fontSize: "11px",
                color: "#cdd6f4",
                backgroundColor: "#313244",
                padding: { x: 12, y: 8 },
                fixedWidth: 580,
                wordWrap: { width: 550 },
                align: "left"
            }).setOrigin(0.5).setInteractive({ useHandCursor: true });

            button.on("pointerover", () => button.setStyle({ backgroundColor: "#45475a" }));
            button.on("pointerout", () => button.setStyle({ backgroundColor: "#313244" }));
            button.on("pointerdown", () => {
                if (this.answerLocked) return;
                const result = this.quizSystem.checkAnswer(index);
                if (!result.correct) {
                    soundSystem.playHit();
                    feedbackText.setText(result.message);
                    return;
                }

                this.answerLocked = true;
                soundSystem.playSuccess();
                scoreSystem.addScore(GAME_SETTINGS.quizBonus);
                scoreSystem.levelIndex += 1;

                if (scoreSystem.levelIndex < LEVELS.length) {
                    scoreSystem.restoreFullLives();
                }

                this.scene.stop("QuizScene");
                this.scene.stop("GameScene");

                if (scoreSystem.levelIndex >= LEVELS.length) {
                    achievementSystem.unlock("bachelor");
                    this.scene.start("GameOverScene", { won: true });
                } else {
                    this.scene.start("GameScene");
                }
            });
        });
    }
}
