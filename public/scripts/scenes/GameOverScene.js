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

        // Run im Top-5 Leaderboard speichern
        const top5 = scoreSystem.recordRunToLeaderboard(this.won ? "B.Sc. Grad" : "Student");

        const title = this.won
            ? "🎓 BACHELOR BESTANDEN!"
            : "💀 EXMATRIKULIERT (BLUE SCREEN)";
        const titleColor = this.won ? "#a6e3a1" : "#f38ba8";

        this.add.text(width / 2, 65, title, {
            fontFamily: "Courier New",
            fontSize: "30px",
            color: titleColor,
            fontStyle: "bold"
        }).setOrigin(0.5);

        this.add.text(width / 2, 115, `Erreichte Punkte: ${scoreSystem.score}  |  Highscore: ${scoreSystem.getHighScore()}`, {
            fontFamily: "Courier New",
            fontSize: "17px",
            color: "#cdd6f4"
        }).setOrigin(0.5);

        // Leaderboard-Anzeige
        this.add.text(width / 2, 160, "--- TOP 5 LEADERBOARD ---", {
            fontFamily: "Courier New",
            fontSize: "15px",
            color: "#f9e2af"
        }).setOrigin(0.5);

        top5.forEach((entry, idx) => {
            this.add.text(
                width / 2,
                188 + idx * 22,
                `${idx + 1}. ${entry.tag.padEnd(11, " ")} - ${entry.score} Pkt (${entry.date})`,
                {
                    fontFamily: "Courier New",
                    fontSize: "13px",
                    color: idx === 0 ? "#a6e3a1" : "#bac2de"
                }
            ).setOrigin(0.5);
        });

        const restartBtn = this.add.text(width / 2 - 110, 355, "[ NEUSTART ]", {
            fontFamily: "Courier New",
            fontSize: "17px",
            color: "#11111b",
            backgroundColor: "#a6e3a1",
            padding: { x: 16, y: 9 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        restartBtn.on("pointerdown", () => {
            scoreSystem.reset();
            this.scene.start("GameScene");
        });

        const menuBtn = this.add.text(width / 2 + 110, 355, "[ HAUPTMENÜ ]", {
            fontFamily: "Courier New",
            fontSize: "17px",
            color: "#cdd6f4",
            backgroundColor: "#313244",
            padding: { x: 16, y: 9 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        menuBtn.on("pointerdown", () => {
            this.scene.start("MainMenuScene");
        });
    }
}
