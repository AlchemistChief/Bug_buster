import test from "node:test";
import assert from "node:assert/strict";
import { LEVELS } from "../public/scripts/data/levels.js";
import { GAME_SETTINGS } from "../public/scripts/config/gameConfig.js";

const PLAYER_HALF_WIDTH = 11;
const PLAYER_HALF_HEIGHT = 9;
const TERMINAL_HALF_WIDTH = 13;
const TERMINAL_HALF_HEIGHT = 20;

function platformSurface(platform) {
    return platform.y - platform.h / 2;
}

function horizontalGap(a, b) {
    const aLeft = a.x - a.w / 2;
    const aRight = a.x + a.w / 2;
    const bLeft = b.x - b.w / 2;
    const bRight = b.x + b.w / 2;
    return Math.max(0, bLeft - aRight, aLeft - bRight);
}

function canJumpBetween(from, to) {
    const verticalRise = platformSurface(from) - platformSurface(to);
    const jumpSpeed = Math.abs(GAME_SETTINGS.jumpVelocity);
    const gravity = GAME_SETTINGS.gravity;
    const maxRise = (jumpSpeed ** 2) / (2 * gravity);

    if (verticalRise > maxRise) return false;

    const discriminant = jumpSpeed ** 2 - 2 * gravity * verticalRise;
    if (discriminant < 0) return false;

    // Descending time at the target platform's top height.
    const landingTime = (jumpSpeed + Math.sqrt(discriminant)) / gravity;
    const horizontalReach = GAME_SETTINGS.playerSpeed * landingTime;
    return horizontalGap(from, to) <= horizontalReach + PLAYER_HALF_WIDTH;
}

function reachablePlatforms(level) {
    const staticPlatforms = level.platforms;
    const movingPlatforms = (level.movingPlatforms || []).map((platform) => ({
        ...platform,
        // Evaluate at a representative point in its travel range.
        x: platform.axis === "x"
            ? (platform.minX + platform.maxX) / 2
            : platform.x,
        y: platform.axis === "y"
            ? (platform.minY + platform.maxY) / 2
            : platform.y
    }));
    const nodes = [...staticPlatforms, ...movingPlatforms];
    const startIndex = nodes.findIndex((platform) => {
        const left = platform.x - platform.w / 2;
        const right = platform.x + platform.w / 2;
        return left <= 50 && right >= 50 && platformSurface(platform) >= 300;
    });

    assert.notEqual(startIndex, -1, `${level.name}: spawn point must have a starting floor`);

    const reached = new Set([startIndex]);
    const queue = [startIndex];
    while (queue.length) {
        const currentIndex = queue.shift();
        for (let nextIndex = 0; nextIndex < nodes.length; nextIndex += 1) {
            if (reached.has(nextIndex)) continue;
            if (canJumpBetween(nodes[currentIndex], nodes[nextIndex])) {
                reached.add(nextIndex);
                queue.push(nextIndex);
            }
        }
    }
    return [...reached].map((index) => nodes[index]);
}

function canReachGoal(level, reached) {
    return reached.some((platform) => {
        const horizontalDistance = Math.max(
            0,
            Math.abs(level.goal.x - platform.x) - platform.w / 2
        );
        const standingPlayerY = platformSurface(platform) - PLAYER_HALF_HEIGHT;
        const verticalDistance = Math.abs(level.goal.y - standingPlayerY);
        return horizontalDistance <= GAME_SETTINGS.playerSpeed * 1.5 + PLAYER_HALF_WIDTH + TERMINAL_HALF_WIDTH &&
            verticalDistance <= GAME_SETTINGS.jumpVelocity ** 2 / (2 * GAME_SETTINGS.gravity) + PLAYER_HALF_HEIGHT + TERMINAL_HALF_HEIGHT;
    });
}

test("the game contains eight ordered semester levels", () => {
    assert.equal(LEVELS.length, 8);
    LEVELS.forEach((level, index) => {
        assert.match(level.name, new RegExp(`Semester ${index + 1}`));
    });
});

test("every level has valid platform, goal, and quiz data", () => {
    for (const level of LEVELS) {
        assert.ok(level.platforms.length > 0, `${level.name}: missing platforms`);
        for (const platform of level.platforms) {
            assert.ok(platform.w > 0 && platform.h > 0, `${level.name}: invalid platform size`);
            assert.ok(platform.x - platform.w / 2 >= 0, `${level.name}: platform starts outside world`);
            assert.ok(platform.x + platform.w / 2 <= GAME_SETTINGS.width, `${level.name}: platform ends outside world`);
            assert.ok(platform.y - platform.h / 2 >= 0, `${level.name}: platform is above world`);
            assert.ok(platform.y + platform.h / 2 <= GAME_SETTINGS.height, `${level.name}: platform is below world`);
        }
        assert.ok(level.goal.x >= 0 && level.goal.x <= GAME_SETTINGS.width, `${level.name}: goal outside world`);
        assert.ok(level.quizPool.length > 0, `${level.name}: missing quiz pool`);
        for (const quiz of level.quizPool) {
            assert.ok(quiz.options.length >= 2, `${level.name}: quiz needs multiple options`);
            assert.equal(quiz.options.filter((option) => option.correct).length, 1, `${level.name}: quiz must have exactly one correct option`);
        }
    }
});

test("moving platforms have valid travel ranges", () => {
    for (const level of LEVELS) {
        for (const platform of level.movingPlatforms || []) {
            assert.ok(platform.w > 0 && platform.h > 0, `${level.name}: invalid moving platform size`);
            assert.ok(platform.speed > 0, `${level.name}: moving platform speed must be positive`);
            if (platform.axis === "x") {
                assert.ok(platform.minX < platform.maxX, `${level.name}: invalid X range`);
                assert.ok(platform.minX >= platform.w / 2, `${level.name}: moving platform can leave left world edge`);
                assert.ok(platform.maxX <= GAME_SETTINGS.width - platform.w / 2, `${level.name}: moving platform can leave right world edge`);
            } else {
                assert.equal(platform.axis, "y", `${level.name}: moving platform axis must be x or y`);
                assert.ok(platform.minY < platform.maxY, `${level.name}: invalid Y range`);
                assert.ok(platform.minY >= platform.h / 2, `${level.name}: moving platform can leave top world edge`);
                assert.ok(platform.maxY <= GAME_SETTINGS.height - platform.h / 2, `${level.name}: moving platform can leave bottom world edge`);
            }
        }
    }
});

test("a jump route from the spawn floor to the goal exists in every semester", () => {
    for (const level of LEVELS) {
        const reached = reachablePlatforms(level);
        assert.ok(reached.length > 1, `${level.name}: no reachable route beyond the starting floor`);
        assert.ok(canReachGoal(level, reached), `${level.name}: goal has no reachable approach`);
    }
});
