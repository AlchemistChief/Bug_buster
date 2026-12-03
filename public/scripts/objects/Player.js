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

        this.sprite = scene.physics.add.sprite(x, y, "player");
        this.sprite.setCollideWorldBounds(false);
        this.sprite.body.setGravityY(GAME_SETTINGS.gravity);

        // Visueller Schild-Ring
        this.shieldGraphic = scene.add.circle(x, y, 20).setStrokeStyle(2, 0x94e2d5).setVisible(false);
    }

    update(inputSystem) {
        const currentSpeed = this.speedBoostActive ? GAME_SETTINGS.boostedSpeed : GAME_SETTINGS.playerSpeed;

        if (inputSystem.isLeftDown()) {
            this.sprite.setVelocityX(-currentSpeed);
        } else if (inputSystem.isRightDown()) {
            this.sprite.setVelocityX(currentSpeed);
        } else {
            this.sprite.setVelocityX(0);
        }

        if (inputSystem.isJumpJustPressed() && this.sprite.body.touching.down) {
            this.sprite.setVelocityY(GAME_SETTINGS.jumpVelocity);
            if (this.soundSystem) this.soundSystem.playJump();
        }

        this.shieldGraphic.setPosition(this.sprite.x, this.sprite.y);
        this.shieldGraphic.setVisible(this.hasShield);
    }

    activateShield() {
        this.hasShield = true;
    }

    activateSpeedBoost(durationMs = 6000) {
        this.speedBoostActive = true;
        this.sprite.setTint(0xf9e2af);
        this.scene.time.delayedCall(durationMs, () => {
            this.speedBoostActive = false;
            if (this.sprite.active) this.sprite.clearTint();
        });
    }

    triggerBriefInvulnerability(durationMs = 1200) {
        this.invulnerable = true;
        this.sprite.setAlpha(0.5);
        this.scene.time.delayedCall(durationMs, () => {
            this.invulnerable = false;
            if (this.sprite.active) this.sprite.setAlpha(1);
        });
    }

    respawn() {
        this.sprite.setPosition(this.spawnX, this.spawnY);
        this.sprite.setVelocity(0, 0);
        this.triggerBriefInvulnerability(1000);
    }
}
