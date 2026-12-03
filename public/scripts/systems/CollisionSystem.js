/**
 * Platform collisions are one-way: the player can jump through a platform
 * from underneath, but can land on its top while falling. This is standard
 * platformer behavior and removes the side/underside traps in older levels.
 */
export function shouldLandOnPlatform(playerSprite, platformSprite) {
    const playerBody = playerSprite?.body;
    const platformBody = platformSprite?.body;
    if (!playerBody || !platformBody || playerBody.velocity.y < 0) return false;

    const previousY = playerBody.prev?.y ?? playerBody.y;
    const previousBottom = previousY + playerBody.height;
    const currentBottom = playerBody.bottom ?? (playerBody.y + playerBody.height);
    const platformTop = platformBody.top ?? platformBody.y;
    const tolerance = 8;

    return previousBottom <= platformTop + tolerance || currentBottom <= platformTop + tolerance;
}

export class CollisionSystem {
    constructor(scene) {
        this.scene = scene;
    }

    setup(player, platforms, movingPlatformsGroup, bugs, coffees, powerUps, terminal, boss, callbacks) {
        const physics = this.scene.physics;
        const landingFilter = (playerSprite, platformSprite) =>
            shouldLandOnPlatform(playerSprite, platformSprite);

        physics.add.collider(
            player.sprite,
            platforms,
            () => {
                // A landing on a static platform ends any previous moving-platform
                // attachment; otherwise the old platform could keep carrying the
                // player after they had already stepped onto solid ground.
                const body = player.sprite.body;
                if (body.blocked.down || body.touching.down) {
                    player.currentPlatform = null;
                }
            },
            landingFilter
        );

        physics.add.collider(
            player.sprite,
            movingPlatformsGroup,
            (playerSprite, platformSprite) => {
                const body = playerSprite.body;
                if (body.blocked.down || body.touching.down) {
                    player.onMovingPlatform(platformSprite);
                }
            },
            landingFilter
        );

        physics.add.overlap(player.sprite, bugs, (playerSprite, bugSprite) => {
            if (bugSprite.active) callbacks.onHitBug(bugSprite);
        });

        physics.add.overlap(player.sprite, coffees, (playerSprite, coffeeSprite) => {
            if (coffeeSprite.active) callbacks.onCollectCoffee(coffeeSprite);
        });

        physics.add.overlap(player.sprite, powerUps, (playerSprite, powerUpSprite) => {
            if (powerUpSprite.active) callbacks.onCollectPowerUp(powerUpSprite);
        });

        if (boss?.sprite?.active) {
            physics.add.overlap(player.sprite, boss.sprite, () => {
                if (!boss.defeated) callbacks.onCollideBoss(boss);
            });
        }

        physics.add.overlap(player.sprite, terminal.sprite, () => {
            if (terminal.sprite.active) callbacks.onReachTerminal();
        });
    }
}
