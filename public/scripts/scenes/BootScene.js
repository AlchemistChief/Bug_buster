export class BootScene extends Phaser.Scene {
    constructor() {
        super("BootScene");
    }

    create() {
        const g = this.make.graphics({ x: 0, y: 0, add: false });

        // Player
        g.fillStyle(0x89b4fa, 1);
        g.fillRoundedRect(0, 0, 28, 28, 4);
        g.fillStyle(0x11111b, 1);
        g.fillRect(4, 7, 8, 5);
        g.fillRect(16, 7, 8, 5);
        g.generateTexture("player", 28, 28);
        g.clear();

        // Bug
        g.fillStyle(0xf38ba8, 1);
        g.fillRoundedRect(0, 0, 26, 26, 6);
        g.fillStyle(0x11111b, 1);
        g.fillCircle(8, 10, 2);
        g.fillCircle(18, 10, 2);
        g.generateTexture("bug", 26, 26);
        g.clear();

        // Boss (größerer Monolith-Gegner)
        g.fillStyle(0xcba6f7, 1);
        g.fillRoundedRect(0, 0, 56, 56, 8);
        g.fillStyle(0x11111b, 1);
        g.fillRect(10, 14, 12, 8);
        g.fillRect(34, 14, 12, 8);
        g.fillRect(14, 36, 28, 6);
        g.generateTexture("boss", 56, 56);
        g.clear();

        // PowerUp
        g.fillStyle(0x94e2d5, 1);
        g.fillCircle(12, 12, 11);
        g.fillStyle(0x11111b, 1);
        g.fillRect(10, 5, 4, 14);
        g.fillRect(5, 10, 14, 4);
        g.generateTexture("powerup", 24, 24);
        g.clear();

        // Kaffee
        g.fillStyle(0xf9e2af, 1);
        g.fillRoundedRect(2, 4, 16, 16, 3);
        g.lineStyle(2, 0xf9e2af, 1);
        g.strokeCircle(19, 12, 4);
        g.generateTexture("coffee", 24, 22);
        g.clear();

        // Terminal
        g.fillStyle(0xa6e3a1, 1);
        g.fillRect(0, 0, 32, 46);
        g.fillStyle(0x11111b, 1);
        g.fillRect(4, 4, 24, 20);
        g.generateTexture("terminal", 32, 46);
        g.clear();

        // Plattform
        g.fillStyle(0x313244, 1);
        g.fillRect(0, 0, 100, 20);
        g.lineStyle(2, 0x89b4fa, 1);
        g.strokeRect(0, 0, 100, 20);
        g.generateTexture("platform", 100, 20);
        g.destroy();

        this.scene.start("MainMenuScene");
    }
}
