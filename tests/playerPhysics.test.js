import test from "node:test";
import assert from "node:assert/strict";
import { Player } from "../public/scripts/objects/Player.js";
import { GAME_SETTINGS } from "../public/scripts/config/gameConfig.js";

function createFakeScene() {
    const created = [];
    const scene = {
        physics: {
            add: {
                sprite(x, y, texture) {
                    const sprite = {
                        x,
                        y,
                        texture,
                        active: true,
                        alpha: 1,
                        body: {
                            blocked: { down: false },
                            touching: { down: false },
                            velocity: { x: 0, y: 0 },
                            setSize() {},
                            setOffset() {},
                            setGravityY() {},
                            setBounce() {},
                            setMaxVelocity() {},
                            setVelocity(xVelocity, yVelocity) {
                                this.velocity.x = xVelocity;
                                this.velocity.y = yVelocity;
                            },
                            setVelocityX(value) { this.velocity.x = value; },
                            setVelocityY(value) { this.velocity.y = value; },
                            reset(xPosition, yPosition) {
                                sprite.x = xPosition;
                                sprite.y = yPosition;
                                this.velocity.x = 0;
                                this.velocity.y = 0;
                            }
                        },
                        setDepth() { return this; },
                        setCollideWorldBounds() { return this; },
                        setFlipX(value) { this.flipX = value; return this; },
                        setAlpha(value) { this.alpha = value; return this; },
                        setPosition(xPosition, yPosition) {
                            this.x = xPosition;
                            this.y = yPosition;
                            return this;
                        }
                    };
                    created.push(sprite);
                    return sprite;
                }
            }
        },
        add: {
            circle(x, y) {
                return {
                    x,
                    y,
                    visible: true,
                    setStrokeStyle() { return this; },
                    setDepth() { return this; },
                    setVisible(value) { this.visible = value; return this; },
                    setPosition(xPosition, yPosition) {
                        this.x = xPosition;
                        this.y = yPosition;
                        return this;
                    }
                };
            }
        },
        time: {
            delayedCall() {}
        }
    };
    return { scene, created };
}

function noInput({ jump = false, left = false, right = false } = {}) {
    return {
        isLeftDown: () => left,
        isRightDown: () => right,
        isJumpJustPressed: () => jump
    };
}

test("player uses the dedicated blue player texture and a centered inset hitbox", () => {
    const { scene, created } = createFakeScene();
    const player = new Player(scene, 50, 390, null);
    assert.equal(created[0].texture, "player");
    assert.equal(player.sprite.body.velocity.x, 0);
    assert.equal(player.spawnX, 50);
});

test("player is carried by a moving platform without losing its platform reference", () => {
    const { scene } = createFakeScene();
    const player = new Player(scene, 100, 100, null);
    const platform = { x: 200, y: 150, active: true };

    player.sprite.body.blocked.down = true;
    player.onMovingPlatform(platform);
    platform.x = 214;
    platform.y = 144;
    player.update(noInput());

    assert.equal(player.sprite.x, 114);
    assert.equal(player.sprite.y, 94);
    assert.equal(player.currentPlatform, platform);
    assert.equal(player.lastPlatformX, 214);
    assert.equal(player.lastPlatformY, 144);
});

test("jumping detaches the player from a moving platform", () => {
    const { scene } = createFakeScene();
    const player = new Player(scene, 100, 100, null);
    const platform = { x: 100, y: 110, active: true };

    player.sprite.body.touching.down = true;
    player.onMovingPlatform(platform);
    player.update(noInput({ jump: true }));

    assert.equal(player.currentPlatform, null);
    assert.equal(player.sprite.body.velocity.y, GAME_SETTINGS.jumpVelocity);
});

test("a jump pressed just before landing is buffered", () => {
    const { scene } = createFakeScene();
    const player = new Player(scene, 100, 100, null);
    player.update(noInput({ jump: true }), 16);
    assert.equal(player.sprite.body.velocity.y, 0);

    player.sprite.body.blocked.down = true;
    player.update(noInput(), 16);
    assert.equal(player.sprite.body.velocity.y, GAME_SETTINGS.jumpVelocity);
});

test("a jump shortly after leaving an edge uses the coyote window", () => {
    const { scene } = createFakeScene();
    const player = new Player(scene, 100, 100, null);
    player.sprite.body.blocked.down = true;
    player.update(noInput(), 16);

    player.sprite.body.blocked.down = false;
    player.update(noInput({ jump: true }), 16);
    assert.equal(player.sprite.body.velocity.y, GAME_SETTINGS.jumpVelocity);
});

test("respawn resets position, velocity, platform attachment, jump timing, and shield", () => {
    const { scene } = createFakeScene();
    const player = new Player(scene, 50, 390, null);
    player.sprite.setPosition(700, 500);
    player.sprite.body.velocity.x = 120;
    player.sprite.body.velocity.y = 250;
    player.currentPlatform = { x: 300, y: 300, active: true };
    player.hasShield = true;
    player.jumpBufferRemaining = 100;
    player.coyoteRemaining = 80;

    player.respawn();

    assert.equal(player.sprite.x, 50);
    assert.equal(player.sprite.y, 390);
    assert.deepEqual(player.sprite.body.velocity, { x: 0, y: 0 });
    assert.equal(player.currentPlatform, null);
    assert.equal(player.hasShield, false);
    assert.equal(player.jumpBufferRemaining, 0);
    assert.equal(player.coyoteRemaining, 0);
    assert.equal(player.invulnerable, true);
});
