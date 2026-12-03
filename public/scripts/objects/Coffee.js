export class Coffee {
    constructor(scene, group, data) {
        this.sprite = group.create(data.x, data.y, "coffee");
        this.sprite.body.setAllowGravity(false);
        this.sprite.body.setImmovable(true);
        this.sprite.body.setSize(18, 16);
        this.sprite.body.setOffset(3, 3);

        scene.tweens.add({
            targets: this.sprite,
            y: data.y - 5,
            duration: 900,
            yoyo: true,
            repeat: -1
        });
    }
}
