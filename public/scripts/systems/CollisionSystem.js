export class CollisionSystem {
    constructor(scene) {
        this.scene = scene;
    }

    setup(player, platforms, bugs, coffees, terminal, callbacks) {
        this.scene.physics.add.collider(player.sprite, platforms);

        this.scene.physics.add.overlap(player.sprite, bugs, (pSprite, bSprite) => {
            callbacks.onHitBug(bSprite);
        });

        this.scene.physics.add.overlap(player.sprite, coffees, (pSprite, cSprite) => {
            callbacks.onCollectCoffee(cSprite);
        });

        this.scene.physics.add.overlap(player.sprite, terminal.sprite, () => {
            callbacks.onReachTerminal();
        });
    }
}
