import { GAME_SETTINGS } from "../config/gameConfig.js";

/**
 * The player is a regular Arcade Physics sprite, not a physics-enabled
 * Container. Containers have different bounds/origin semantics and were the
 * source of the old hitbox and platform-contact problems.
 */
export class Player {
    constructor(scene, x, y, soundSystem) {
        this.scene = scene;
        this.soundSystem = soundSystem;
        this.spawnX = x;
        this.spawnY = y;

        this.hasShield = false;
        this.speedBoostActive = false;
        this.invulnerable = false;
        this.currentPlatform = null;
        this.lastPlatformX = x;
        this.lastPlatformY = y;
        this.jumpBufferRemaining = 0;
        this.coyoteRemaining = 0;
        this.walkAnimTimer = 0;
        this.walkFrame = false;

        this.gameObject = scene.physics.add.sprite(x, y, "player");
        this.gameObject.setDepth(10);
        this.gameObject.setCollideWorldBounds(false);

        // The texture is 28x32. A slightly inset body avoids collisions on
        // transparent/rounded corners while staying close to the visible art.
        this.gameObject.body.setSize(22, 26);
        this.gameObject.body.setOffset(3, 4);
        this.gameObject.body.setGravityY(GAME_SETTINGS.gravity);
        this.gameObject.body.setBounce(0);
        this.gameObject.body.setMaxVelocity(420, 900);

        this.shieldGraphic = scene.add.circle(x, y, 23)
            .setStrokeStyle(2, 0x94e2d5)
            .setDepth(9)
            .setVisible(false);
    }

    /** Keep the existing public API used by scenes and collision systems. */
    get sprite() {
        return this.gameObject;
    }

    onMovingPlatform(platformSprite) {
        if (!platformSprite?.active) return;

        this.currentPlatform = platformSprite;
        this.lastPlatformX = platformSprite.x;
        this.lastPlatformY = platformSprite.y;
    }

    update(inputSystem, delta = 16.667) {
        const body = this.gameObject.body;
        const grounded = body.blocked.down || body.touching.down;
        const frameDelta = Number.isFinite(delta) ? Math.min(Math.max(delta, 0), 100) : 16.667;
        const jumpPressed = inputSystem.isJumpJustPressed();

        // Buffer a jump briefly before landing and allow a short coyote window
        // after leaving an edge. This makes narrow platform transitions fairer.
        this.jumpBufferRemaining = jumpPressed
            ? GAME_SETTINGS.jumpBufferMs
            : Math.max(0, this.jumpBufferRemaining - frameDelta);
        this.coyoteRemaining = grounded
            ? GAME_SETTINGS.coyoteTimeMs
            : Math.max(0, this.coyoteRemaining - frameDelta);

        // Moving platforms are advanced immediately before this method. Carry
        // the player by exactly their displacement from the previous frame.
        // The contact callback refreshes the anchor after the physics step.
        if (
            this.currentPlatform?.active &&
            grounded &&
            !jumpPressed
        ) {
            const dx = this.currentPlatform.x - this.lastPlatformX;
            const dy = this.currentPlatform.y - this.lastPlatformY;
            if (Number.isFinite(dx) && Number.isFinite(dy)) {
                this.gameObject.setPosition(this.gameObject.x + dx, this.gameObject.y + dy);
            }
            this.lastPlatformX = this.currentPlatform.x;
            this.lastPlatformY = this.currentPlatform.y;
        } else if (!grounded || jumpPressed || !this.currentPlatform?.active) {
            this.currentPlatform = null;
        }

        const speed = this.speedBoostActive
            ? GAME_SETTINGS.boostedSpeed
            : GAME_SETTINGS.playerSpeed;

        let velocityX = 0;
        if (inputSystem.isLeftDown()) {
            velocityX = -speed;
            this.gameObject.setFlipX(true);
        } else if (inputSystem.isRightDown()) {
            velocityX = speed;
            this.gameObject.setFlipX(false);
        }

        body.setVelocityX(velocityX);

        // Dezente Laufanimation beim Gehen am Boden
        if (typeof this.gameObject.setTexture === "function") {
            if (velocityX !== 0 && grounded) {
                this.walkAnimTimer += frameDelta;
                if (this.walkAnimTimer >= 130) {
                    this.walkAnimTimer = 0;
                    this.walkFrame = !this.walkFrame;
                    this.gameObject.setTexture(this.walkFrame ? "player_walk" : "player");
                }
            } else {
                this.walkAnimTimer = 0;
                this.walkFrame = false;
                this.gameObject.setTexture("player");
            }
        }

        const canJump = grounded || this.coyoteRemaining > 0;
        if (this.jumpBufferRemaining > 0 && canJump) {
            this.currentPlatform = null;
            this.jumpBufferRemaining = 0;
            this.coyoteRemaining = 0;
            body.setVelocityY(GAME_SETTINGS.jumpVelocity);
            this.soundSystem?.playJump();
        }

        this.shieldGraphic.setPosition(this.gameObject.x, this.gameObject.y);
        this.shieldGraphic.setVisible(this.hasShield);
    }

    activateShield() {
        this.hasShield = true;
    }

    activateSpeedBoost(durationMs = 6000) {
        this.speedBoostActive = true;
        this.scene.time.delayedCall(durationMs, () => {
            this.speedBoostActive = false;
        });
    }

    triggerBriefInvulnerability(durationMs = 1200) {
        this.invulnerable = true;
        this.gameObject.setAlpha(0.5);

        this.scene.time.delayedCall(durationMs, () => {
            this.invulnerable = false;
            if (this.gameObject.active) this.gameObject.setAlpha(1);
        });
    }

    respawn() {
        this.gameObject.body.reset(this.spawnX, this.spawnY);
        this.gameObject.body.setVelocity(0, 0);
        this.gameObject.setAlpha(1);
        this.currentPlatform = null;
        this.lastPlatformX = this.spawnX;
        this.lastPlatformY = this.spawnY;
        this.jumpBufferRemaining = 0;
        this.coyoteRemaining = 0;
        this.hasShield = false;
        this.shieldGraphic.setVisible(false);
        this.triggerBriefInvulnerability(1000);
    }
}
