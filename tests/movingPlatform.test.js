import test from "node:test";
import assert from "node:assert/strict";
import { MovingPlatform } from "../public/scripts/objects/MovingPlatform.js";

function createFakePlatformScene() {
    const sprite = {
        x: 105,
        y: 200,
        active: true,
        body: {
            setAllowGravity(value) { this.allowGravity = value; },
            setImmovable(value) { this.immovable = value; },
            updateFromGameObject() { this.syncedX = sprite.x; this.syncedY = sprite.y; }
        },
        setDisplaySize(width, height) { this.displayWidth = width; this.displayHeight = height; },
        destroy() { this.destroyed = true; this.active = false; }
    };
    const label = {
        x: 0,
        y: 0,
        setOrigin() { return this; },
        setDepth() { return this; },
        setPosition(x, y) { this.x = x; this.y = y; return this; },
        destroy() { this.destroyed = true; }
    };
    const scene = {
        add: {
            text() { return label; }
        }
    };
    const group = {
        create() { return sprite; }
    };
    return { scene, group, sprite, label };
}

test("moving platform clamps at its endpoint and reverses direction", () => {
    const { scene, group, sprite } = createFakePlatformScene();
    const platform = new MovingPlatform(scene, group, {
        x: 105,
        y: 200,
        w: 110,
        h: 18,
        minX: 100,
        maxX: 110,
        speed: 100,
        axis: "x",
        label: "TEST"
    });

    platform.update(100);
    assert.equal(sprite.x, 110);
    assert.equal(platform.direction, -1);
    assert.equal(sprite.body.syncedX, 110);

    platform.update(100);
    assert.equal(sprite.x, 105);
    assert.equal(platform.direction, -1);
});

test("moving platform destruction also removes its label", () => {
    const { scene, group, sprite, label } = createFakePlatformScene();
    const platform = new MovingPlatform(scene, group, {
        x: 105,
        y: 200,
        w: 110,
        h: 18,
        minX: 100,
        maxX: 110,
        speed: 100,
        axis: "x",
        label: "TEST"
    });

    platform.destroy();
    assert.equal(sprite.destroyed, true);
    assert.equal(label.destroyed, true);
});
