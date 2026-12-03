export class CollisionSystem {
    constructor(scene) {
        this.scene = scene;
    }

    setup(player, platforms, movingPlatformsGroup, bugs, coffees, powerUps, terminal, boss, callbacks) {
        this.scene.physics.add.collider(player.sprite, platforms);
        this.scene.physics.add.collider(player.sprite, movingPlatformsGroup, (pSprite, mpSprite) => {
            // Übergabe der Plattform-Geschwindigkeit an den Player zur Mitnahme
            if (player.onMovingPlatform) {
                player.onMovingPlatform(mpSprite);
            }
        });

        this.scene.physics.add.overlap(player.sprite, bugs, (pSprite, bSprite) => {
            callbacks.onHitBug(bSprite);
        });

        this.scene.physics.add.overlap(player.sprite, coffees, (pSprite, cSprite) => {
            callbacks.onCollectCoffee(cSprite);
        });

        this.scene.physics.add.overlap(player.sprite, powerUps, (pSprite, puSprite) => {
            callbacks.onCollectPowerUp(puSprite);
        });

        if (boss) {
            this.scene.physics.add.overlap(player.sprite, boss.sprite, () => {
                callbacks.onCollideBoss(boss);
            });
        }

        this.scene.physics.add.overlap(player.sprite, terminal.sprite, () => {
            callbacks.onReachTerminal();
        });
    }
}
