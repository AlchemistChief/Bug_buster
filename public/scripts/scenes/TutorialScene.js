export class TutorialScene extends Phaser.Scene {
    constructor() {
        super("TutorialScene");
    }

    create() {
        const { width } = this.scale;
        const achievementSystem = this.registry.get("achievementSystem");

        this.add.text(width / 2, 45, "📘 TUTORIAL & ACHIEVEMENTS", {
            fontFamily: "Courier New",
            fontSize: "26px",
            color: "#89b4fa",
            fontStyle: "bold"
        }).setOrigin(0.5);

        const guide = [
            "• Steuerung: [A/D] oder [←/→] Laufen | [W/Space] Springen | [ESC/P] Pause",
            "• Ziel: Erreiche das grüne Terminal und löse den zufälligen Compiler-Error.",
            "• Power-Ups: Verleihen dir ein Schutzschild, Speed-Boost oder Extra-ECTS.",
            "• Bossfight (Sem. 6): Springe 3x auf den Kopf des Legacy-Bosses!",
            "• Semester-Bonus: Nach jedem bestandenen Semester werden deine 3 Leben aufgefüllt."
        ].join("\n");

        this.add.text(width / 2, 135, guide, {
            fontFamily: "Courier New",
            fontSize: "13px",
            color: "#cdd6f4",
            lineSpacing: 6
        }).setOrigin(0.5);

        this.add.text(width / 2, 225, "--- FREIGESCHALTETE ERFOLGE ---", {
            fontFamily: "Courier New",
            fontSize: "15px",
            color: "#f9e2af"
        }).setOrigin(0.5);

        const achs = achievementSystem.getAllWithStatus();
        achs.forEach((a, i) => {
            const status = a.isUnlocked ? "✔" : "🔒";
            const color = a.isUnlocked ? "#a6e3a1" : "#6c7086";
            this.add.text(width / 2, 255 + i * 22, `${status} ${a.title} – ${a.desc}`, {
                fontFamily: "Courier New",
                fontSize: "13px",
                color
            }).setOrigin(0.5);
        });

        const backBtn = this.add.text(width / 2, 405, "[ ZURÜCK ZUM HAUPTMENÜ ]", {
            fontFamily: "Courier New",
            fontSize: "16px",
            color: "#11111b",
            backgroundColor: "#89b4fa",
            padding: { x: 16, y: 8 }
        }).setOrigin(0.5).setInteractive({ useHandCursor: true });

        backBtn.on("pointerdown", () => this.scene.start("MainMenuScene"));
    }
}
