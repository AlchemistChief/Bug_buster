export class CollisionSystem {
    constructor(scene) {
        this.scene = scene;
    }

    setup(player, platforms, movingPlatformsGroup, bugs, coffees, powerUps, terminal, boss, callbacks) {
        this.scene.physics.add.collider(player.sprite, platforms);
        this.scene.physics.add.collider(player.sprite, movingPlatformsGroup);

        // Kollision Spieler <-> Bugs
        this.scene.physics.add.overlap(player.sprite, bugs, (pSprite, bSprite) => {
            callbacks.onHitBug(bSprite);
        });

        // Kollision Spieler <-> Kaffee
        this.scene.physics.add.overlap(player.sprite, coffees, (pSprite, cSprite) => {
            callbacks.onCollectCoffee(cSprite);
        });

        // Kollision Spieler <-> PowerUps
        this.scene.physics.add.overlap(player.sprite, powerUps, (pSprite, puSprite) => {
            callbacks.onCollectPowerUp(puSprite);
        });

        // Kollision Spieler <-> Boss (falls im Level vorhanden)
        if (boss) {
            this.scene.physics.add.overlap(player.sprite, boss.sprite, () => {
                callbacks.onCollideBoss(boss);
            });
        }

        // Kollision Spieler <-> Ziel-Terminal
        this.scene.physics.add.overlap(player.sprite, terminal.sprite, () => {
            callbacks.onReachTerminal();
        });
    }
}
