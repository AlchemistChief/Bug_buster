export class BootScene extends Phaser.Scene {
    constructor() {
        super("BootScene");
    }

    create() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });

        // Player and enemy use the same silhouette; color communicates team.
        const drawBugCharacter = (textureKey, color) => {
            graphics.clear();
            graphics.fillStyle(color, 1);
            graphics.fillRoundedRect(0, 0, 26, 22, 5);
            graphics.fillStyle(0x11111b, 1);
            graphics.fillRect(5, 6, 5, 5);
            graphics.fillRect(16, 6, 5, 5);
            graphics.fillStyle(0xffffff, 0.8);
            graphics.fillRect(6, 6, 2, 2);
            graphics.fillRect(17, 6, 2, 2);
            graphics.generateTexture(textureKey, 26, 22);
        };

        drawBugCharacter("bug", 0xf38ba8);
        drawBugCharacter("player", 0x89b4fa);

        graphics.clear();
        graphics.fillStyle(0xcba6f7, 1);
        graphics.fillRoundedRect(0, 0, 56, 56, 8);
        graphics.fillStyle(0x11111b, 1);
        graphics.fillRect(10, 14, 12, 8);
        graphics.fillRect(34, 14, 12, 8);
        graphics.fillRect(14, 36, 28, 6);
        graphics.generateTexture("boss", 56, 56);

        graphics.clear();
        graphics.fillStyle(0x94e2d5, 1);
        graphics.fillCircle(12, 12, 11);
        graphics.fillStyle(0x11111b, 1);
        graphics.fillRect(10, 5, 4, 14);
        graphics.fillRect(5, 10, 14, 4);
        graphics.generateTexture("powerup", 24, 24);

        graphics.clear();
        graphics.fillStyle(0xf9e2af, 1);
        graphics.fillRoundedRect(2, 4, 16, 16, 3);
        graphics.lineStyle(2, 0xf9e2af, 1);
        graphics.strokeCircle(19, 12, 4);
        graphics.generateTexture("coffee", 24, 22);

        graphics.clear();
        graphics.fillStyle(0xa6e3a1, 1);
        graphics.fillRect(0, 0, 32, 46);
        graphics.fillStyle(0x11111b, 1);
        graphics.fillRect(4, 4, 24, 20);
        graphics.fillStyle(0x89b4fa, 1);
        graphics.fillRect(8, 9, 16, 2);
        graphics.fillRect(8, 15, 11, 2);
        graphics.generateTexture("terminal", 32, 46);

        graphics.clear();
        graphics.fillStyle(0x313244, 1);
        graphics.fillRect(0, 0, 100, 20);
        graphics.fillStyle(0x45475a, 1);
        graphics.fillRect(0, 0, 100, 4);
        graphics.lineStyle(2, 0x89b4fa, 1);
        graphics.strokeRect(0, 0, 100, 20);
        graphics.generateTexture("platform", 100, 20);
        graphics.destroy();

        this.scene.start("MainMenuScene");
    }
}
