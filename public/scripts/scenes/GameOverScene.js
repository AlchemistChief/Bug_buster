export class GameOverScene extends Phaser.Scene {
    constructor() {
        super("GameOverScene");
    }

    init(data) {
        this.won = data.won;
    }

    create() {
        const { width } = this.scale;
        const scoreSystem = this.registry.get("scoreSystem");

        const title = this.won
            ? "🎓 BACHELOR BESTANDEN!"
            : "💀 EXMATRIKULIERT (BLUE SCREEN)";
        const titleColor = this.won ? "#a6e3a1" : "#f38ba8";

        this.add.text(width / 2, 110, title, {
            fontFamily: "Courier New",
            fontSize: "32px",
            color: titleColor,
            fontStyle: "bold"
        }).setOrigin(0.5);

        this.add.text(width / 2, 190, `Erreichte Punkte: ${scoreSystem.score}`, {
            fontFamily: "Courier New",
            fontSize: "20px",
            color: "#cdd6f4"
        }).setOrigin(0.5);

        this.add.text(width / 2, 230, `Lokaler Highscore: ${scoreSystem.getHighScore()}`, {
            fontFamily: "Courier New",
            fontSize: "18px",
            color: "#f9e2af"
        }).setOrigin(0.5);

        const restartBtn = this.add.text(width / 2, 310, "[ NEUSTART ]", {
            fontFamily: "Courier New",
            fontSize: "18px",
            color: "#11111b",
            backgroundColor: "#a6e3a1",
            padding: { x: 18, y: 10 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        restartBtn.on("pointerdown", () => {
            scoreSystem.reset();
            this.scene.start("GameScene");
        });

        const menuBtn = this.add.text(width / 2, 365, "[ HAUPTMENÜ ]", {
            fontFamily: "Courier New",
            fontSize: "16px",
            color: "#cdd6f4",
            backgroundColor: "#313244",
            padding: { x: 16, y: 8 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        menuBtn.on("pointerdown", () => {
            this.scene.start("MainMenuScene");
        });
    }
}
