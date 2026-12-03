export class GameOverScene extends Phaser.Scene {
    constructor() {
        super("GameOverScene");
    }

    init(data) {
        this.won = Boolean(data.won);
    }

    create() {
        const { width } = this.scale;
        const scoreSystem = this.registry.get("scoreSystem");
        this.registry.get("soundSystem").stopBackgroundMusic();

        const leaderboard = scoreSystem.recordRunToLeaderboard(this.won ? "B.Sc. Grad" : "Student");
        const title = this.won
            ? "BACHELOR BESTANDEN!"
            : "EXMATRIKULIERT (BLUE SCREEN)";
        const titleColor = this.won ? "#a6e3a1" : "#f38ba8";

        this.add.text(width / 2, 65, title, {
            fontFamily: "Courier New",
            fontSize: "27px",
            color: titleColor,
            fontStyle: "bold"
        }).setOrigin(0.5);

        this.add.text(width / 2, 115, `Erreichte Punkte: ${scoreSystem.score}  |  Highscore: ${scoreSystem.getHighScore()}`, {
            fontFamily: "Courier New",
            fontSize: "16px",
            color: "#cdd6f4"
        }).setOrigin(0.5);

        this.add.text(width / 2, 160, "--- TOP 5 LEADERBOARD ---", {
            fontFamily: "Courier New",
            fontSize: "15px",
            color: "#f9e2af"
        }).setOrigin(0.5);

        leaderboard.forEach((entry, index) => {
            const safeTag = String(entry.tag || "DHBW-Dev").slice(0, 11);
            this.add.text(
                width / 2,
                188 + index * 22,
                `${index + 1}. ${safeTag.padEnd(11, " ")} - ${entry.score} Pkt (${entry.date || "--"})`,
                {
                    fontFamily: "Courier New",
                    fontSize: "13px",
                    color: index === 0 ? "#a6e3a1" : "#bac2de"
                }
            ).setOrigin(0.5);
        });

        const restartButton = this.add.text(width / 2 - 110, 355, "[ NEUSTART ]", {
            fontFamily: "Courier New",
            fontSize: "17px",
            color: "#11111b",
            backgroundColor: "#a6e3a1",
            padding: { x: 16, y: 9 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        restartButton.on("pointerdown", () => {
            scoreSystem.reset();
            this.scene.start("GameScene");
        });

        const menuButton = this.add.text(width / 2 + 110, 355, "[ HAUPTMENÜ ]", {
            fontFamily: "Courier New",
            fontSize: "17px",
            color: "#cdd6f4",
            backgroundColor: "#313244",
            padding: { x: 16, y: 9 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        menuButton.on("pointerdown", () => this.scene.start("MainMenuScene"));
    }
}
