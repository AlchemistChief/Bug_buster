import { InputSystem } from "../systems/InputSystem.js";

export class MainMenuScene extends Phaser.Scene {
    constructor() {
        super("MainMenuScene");
    }

    create() {
        const { width } = this.scale;
        this.inputSystem = new InputSystem(this);

        const scoreSystem = this.registry.get("scoreSystem");
        scoreSystem.reset();

        this.add.text(width / 2, 100, "BUG BUSTER", {
            fontFamily: "Courier New",
            fontSize: "48px",
            color: "#f38ba8",
            fontStyle: "bold"
        }).setOrigin(0.5);

        this.add.text(width / 2, 150, "// DHBW COMPILER EDITION", {
            fontFamily: "Courier New",
            fontSize: "20px",
            color: "#89b4fa"
        }).setOrigin(0.5);

        this.add.text(
            width / 2,
            230,
            "Sammle Kaffee, weiche Bugs aus und fixe am Levelende\nden Compiler-Error, um ins nächste Semester zu kommen.",
            {
                fontFamily: "Courier New",
                fontSize: "15px",
                color: "#cdd6f4",
                align: "center"
            }
        ).setOrigin(0.5);

        this.add.text(width / 2, 295, `Highscore: ${scoreSystem.getHighScore()} Punkte`, {
            fontFamily: "Courier New",
            fontSize: "16px",
            color: "#f9e2af"
        }).setOrigin(0.5);

        const startBtn = this.add.text(width / 2, 360, "[ SPIEL STARTEN (ENTER / KLICK) ]", {
            fontFamily: "Courier New",
            fontSize: "20px",
            color: "#a6e3a1",
            backgroundColor: "#313244",
            padding: { x: 16, y: 10 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        startBtn.on("pointerdown", () => this.scene.start("GameScene"));
    }

    update() {
        if (this.inputSystem.isStartJustPressed()) {
            this.scene.start("GameScene");
        }
    }
}
