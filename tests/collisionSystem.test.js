import test from "node:test";
import assert from "node:assert/strict";
import { shouldLandOnPlatform } from "../public/scripts/systems/CollisionSystem.js";

function bodies({ playerY, previousY, velocityY, playerHeight = 18, platformY = 100 }) {
    const platformTop = platformY;
    return {
        player: {
            body: {
                y: playerY,
                prev: { y: previousY },
                height: playerHeight,
                bottom: playerY + playerHeight,
                velocity: { y: velocityY }
            }
        },
        platform: {
            body: {
                y: platformTop,
                top: platformTop
            }
        }
    };
}

test("platform filter accepts a falling player approaching from above", () => {
    const { player, platform } = bodies({
        playerY: 83,
        previousY: 75,
        velocityY: 180,
        platformY: 100
    });
    assert.equal(shouldLandOnPlatform(player, platform), true);
});

test("platform filter ignores a player rising through from underneath", () => {
    const { player, platform } = bodies({
        playerY: 118,
        previousY: 126,
        velocityY: -260,
        platformY: 100
    });
    assert.equal(shouldLandOnPlatform(player, platform), false);
});

test("platform filter ignores a player falling below the platform", () => {
    const { player, platform } = bodies({
        playerY: 121,
        previousY: 115,
        velocityY: 200,
        platformY: 100
    });
    assert.equal(shouldLandOnPlatform(player, platform), false);
});
