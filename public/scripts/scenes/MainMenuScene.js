import { InputSystem } from "../systems/InputSystem.js";

export class MainMenuScene extends Phaser.Scene {
    constructor() {
        super("MainMenuScene");
    }

    create() {
        const { width } = this.scale;
        this.inputSystem = new InputSystem(this);

        const scoreSystem = this.registry.get("scoreSystem");
        const soundSystem = this.registry.get("soundSystem");
        scoreSystem.reset();

        this.add.text(width / 2, 65, "BUG BUSTER", {
            fontFamily: "Courier New",
            fontSize: "44px",
            color: "#f38ba8",
            fontStyle: "bold"
        }).setOrigin(0.5);

        this.add.text(width / 2, 108, "// DHBW COMPILER EDITION (6 SEMESTER)", {
            fontFamily: "Courier New",
            fontSize: "17px",
            color: "#89b4fa"
        }).setOrigin(0.5);

        // Leaderboard Top 3 Vorschau
        const board = scoreSystem.getLeaderboard().slice(0, 3);
        let boardText = "🏆 TOP HIGHSCORES: ";
        boardText += board.length > 0
            ? board.map((b, i) => `#${i + 1} ${b.score} Pkt`).join(" | ")
            : "Noch keine Einträge";

        this.add.text(width / 2, 148, boardText, {
            fontFamily: "Courier New",
            fontSize: "13px",
            color: "#f9e2af"
        }).setOrigin(0.5);

        const makeBtn = (y, text, bg, fg, callback) => {
            const btn = this.add.text(width / 2, y, text, {
                fontFamily: "Courier New",
                fontSize: "18px",
                color: fg,
                backgroundColor: bg,
                padding: { x: 18, y: 9 }
            }).setOrigin(0.5).setInteractive({ useHandCursor: true });

            btn.on("pointerdown", () => {
                soundSystem.initContext();
                callback();
            });
            return btn;
        };

        makeBtn(215, "[ SPIEL STARTEN (ENTER) ]", "#a6e3a1", "#11111b", () => {
            this.scene.start("GameScene");
        });

        makeBtn(270, "[ TUTORIAL & STEUERUNG ]", "#313244", "#cdd6f4", () => {
            this.scene.start("TutorialScene");
        });

        const muteBtn = makeBtn(
            325,
            soundSystem.muted ? "[ TON: AUS 🔇 ]" : "[ TON: AN 🔊 ]",
            "#313244",
            "#89dceb",
            () => {
                soundSystem.muted = !soundSystem.muted;
                muteBtn.setText(soundSystem.muted ? "[ TON: AUS 🔇 ]" : "[ TON: AN 🔊 ]");
            }
        );

        this.add.text(width / 2, 395, "Pause im Spiel: [ESC] oder [P]  |  Mobile Touch-Buttons aktiv", {
            fontFamily: "Courier New",
            fontSize: "12px",
            color: "#a6adc8"
        }).setOrigin(0.5);
    }

    update() {
        if (this.inputSystem.isStartJustPressed()) {
            this.scene.start("GameScene");
        }
    }
}
