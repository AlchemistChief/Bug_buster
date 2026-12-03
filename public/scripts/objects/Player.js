import { GAME_SETTINGS } from "../config/gameConfig.js";

export class Player {
    constructor(scene, x, y, soundSystem) {
        this.scene = scene;
        this.soundSystem = soundSystem;
        this.spawnX = x;
        this.spawnY = y;

        this.hasShield = false;
        this.speedBoostActive = false;
        this.invulnerable = false;

        // Phaser Container für den detailreichen Studenten
        this.container = scene.add.container(x, y);
        scene.physics.world.enable(this.container);
        this.container.body.setSize(26, 34);
        this.container.body.setOffset(-13, -17);
        this.container.body.setCollideWorldBounds(false);
        this.container.body.setGravityY(GAME_SETTINGS.gravity);

        // Grafikkomponenten des Studenten
        this.bodyRect = scene.add.rectangle(0, 4, 22, 22, 0x89b4fa); // Hoodie-Körper
        this.head = scene.add.circle(0, -10, 8, 0xf5e0dc); // Kopf
        this.hair = scene.add.rectangle(0, -15, 14, 5, 0xf9e2af); // Haare
        this.glasses = scene.add.rectangle(0, -10, 10, 3, 0x11111b); // Nerd-Brille
        this.laptop = scene.add.rectangle(6, 8, 10, 5, 0xa6e3a1); // Laptop in der Hand

        this.container.add([this.bodyRect, this.head, this.hair, this.glasses, this.laptop]);

        // Visueller Schild-Ring
        this.shieldGraphic = scene.add.circle(x, y, 22).setStrokeStyle(2, 0x94e2d5).setVisible(false);

        // Referenz auf aktuelle bewegliche Plattform für Mitnahme
        this.currentPlatform = null;
        this.lastPlatformX = 0;
        this.lastPlatformY = 0;
    }

    get sprite() {
        return this.container;
    }

    onMovingPlatform(mpSprite) {
        this.currentPlatform = mpSprite;
        this.lastPlatformX = mpSprite.x;
        this.lastPlatformY = mpSprite.y;
    }

    update(inputSystem) {
        const currentSpeed = this.speedBoostActive ? GAME_SETTINGS.boostedSpeed : GAME_SETTINGS.playerSpeed;
        let vx = 0;

        if (inputSystem.isLeftDown()) {
            vx = -currentSpeed;
            this.container.setScale(-1, 1);
        } else if (inputSystem.isRightDown()) {
            vx = currentSpeed;
            this.container.setScale(1, 1);
        }

        // Plattform-Mitnahme anwenden, wenn der Spieler auf einer beweglichen Plattform steht
        if (this.container.body.touching.down && this.currentPlatform && this.currentPlatform.active) {
            const dx = this.currentPlatform.x - this.lastPlatformX;
            const dy = this.currentPlatform.y - this.lastPlatformY;
            this.container.x += dx;
            this.container.y += dy;
        }

        if (this.currentPlatform) {
            this.lastPlatformX = this.currentPlatform.x;
            this.lastPlatformY = this.currentPlatform.y;
        }
        this.currentPlatform = null;

        // WICHTIG: Bei Phaser-Containern muss setVelocityX / setVelocityY auf container.body aufgerufen werden!
        this.container.body.setVelocityX(vx);

        if (inputSystem.isJumpJustPressed() && this.container.body.touching.down) {
            this.container.body.setVelocityY(GAME_SETTINGS.jumpVelocity);
            if (this.soundSystem) this.soundSystem.playJump();
        }

        this.shieldGraphic.setPosition(this.container.x, this.container.y);
        this.shieldGraphic.setVisible(this.hasShield);
    }

    activateShield() {
        this.hasShield = true;
    }

    activateSpeedBoost(durationMs = 6000) {
        this.speedBoostActive = true;
        this.bodyRect.setFillStyle(0xf9e2af);
        this.scene.time.delayedCall(durationMs, () => {
            this.speedBoostActive = false;
            if (this.bodyRect && this.bodyRect.active) {
                this.bodyRect.setFillStyle(0x89b4fa);
            }
        });
    }

    triggerBriefInvulnerability(durationMs = 1200) {
        this.invulnerable = true;
        this.container.setAlpha(0.5);
        this.scene.time.delayedCall(durationMs, () => {
            this.invulnerable = false;
            if (this.container.active) this.container.setAlpha(1);
        });
    }

    respawn() {
        this.container.setPosition(this.spawnX, this.spawnY);
        this.container.body.setVelocity(0, 0);
        this.currentPlatform = null;
        this.triggerBriefInvulnerability(1000);
    }
}
