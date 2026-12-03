export class PauseScene extends Phaser.Scene {
    constructor() {
        super("PauseScene");
    }

    create() {
        const { width, height } = this.scale;
        const soundSystem = this.registry.get("soundSystem");

        this.add.rectangle(width / 2, height / 2, width, height, 0x11111b, 0.78);
        this.add.rectangle(width / 2, height / 2, 380, 250, 0x181825)
            .setStrokeStyle(2, 0x89b4fa);

        this.add.text(width / 2, 145, "SPIEL PAUSIERT", {
            fontFamily: "Courier New",
            fontSize: "24px",
            color: "#89b4fa",
            fontStyle: "bold"
        }).setOrigin(0.5);

        const makeButton = (y, label, callback) => {
            const button = this.add.text(width / 2, y, label, {
                fontFamily: "Courier New",
                fontSize: "16px",
                color: "#cdd6f4",
                backgroundColor: "#313244",
                padding: { x: 16, y: 8 }
            }).setOrigin(0.5).setInteractive({ useHandCursor: true });
            button.on("pointerdown", callback);
            return button;
        };

        makeButton(205, "[ WEITERSPIELEN ]", () => {
            this.scene.stop("PauseScene");
            this.scene.resume("GameScene");
        });

        const muteButton = makeButton(
            255,
            soundSystem.muted ? "[ TON: AUS 🔇 ]" : "[ TON: AN 🔊 ]",
            () => {
                const muted = soundSystem.toggleMuted();
                muteButton.setText(muted ? "[ TON: AUS 🔇 ]" : "[ TON: AN 🔊 ]");
            }
        );

        makeButton(305, "[ ZUM HAUPTMENÜ ]", () => {
            this.scene.stop("PauseScene");
            this.scene.stop("GameScene");
            this.scene.start("MainMenuScene");
        });
    }
}
