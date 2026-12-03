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
        soundSystem.stopBackgroundMusic();
        scoreSystem.reset();

        this.add.text(width / 2, 65, "BUG BUSTER", {
            fontFamily: "Courier New",
            fontSize: "44px",
            color: "#f38ba8",
            fontStyle: "bold"
        }).setOrigin(0.5);

        this.add.text(width / 2, 108, "// DHBW COMPILER EDITION (8 SEMESTER)", {
            fontFamily: "Courier New",
            fontSize: "17px",
            color: "#89b4fa"
        }).setOrigin(0.5);

        const leaderboard = scoreSystem.getLeaderboard().slice(0, 3);
        const leaderboardText = leaderboard.length > 0
            ? leaderboard.map((entry, index) => `#${index + 1} ${entry.score} Pkt`).join(" | ")
            : "Noch keine Einträge";

        this.add.text(width / 2, 148, `🏆 TOP HIGHSCORES: ${leaderboardText}`, {
            fontFamily: "Courier New",
            fontSize: "13px",
            color: "#f9e2af"
        }).setOrigin(0.5);

        const makeButton = (y, label, backgroundColor, color, callback) => {
            const button = this.add.text(width / 2, y, label, {
                fontFamily: "Courier New",
                fontSize: "18px",
                color,
                backgroundColor,
                padding: { x: 18, y: 9 }
            }).setOrigin(0.5).setInteractive({ useHandCursor: true });

            button.on("pointerdown", () => {
                soundSystem.initContext();
                callback();
            });
            return button;
        };

        const startGame = () => this.scene.start("GameScene");
        makeButton(215, "[ SPIEL STARTEN (ENTER) ]", "#a6e3a1", "#11111b", startGame);
        makeButton(270, "[ TUTORIAL & STEUERUNG ]", "#313244", "#cdd6f4", () => {
            this.scene.start("TutorialScene");
        });

        const muteButton = makeButton(
            325,
            soundSystem.muted ? "[ TON: AUS 🔇 ]" : "[ TON: AN 🔊 ]",
            "#313244",
            "#89dceb",
            () => {
                const muted = soundSystem.toggleMuted();
                muteButton.setText(muted ? "[ TON: AUS 🔇 ]" : "[ TON: AN 🔊 ]");
            }
        );

        this.add.text(width / 2, 395, "Pause: [ESC] / [P]  |  Bewegung: A/D oder Pfeile  |  Sprung: W/Space", {
            fontFamily: "Courier New",
            fontSize: "11px",
            color: "#a6adc8"
        }).setOrigin(0.5);

        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => this.inputSystem.destroy());
    }

    update() {
        if (this.inputSystem.isStartJustPressed()) {
            this.registry.get("soundSystem").initContext();
            this.scene.start("GameScene");
        }
    }
}
