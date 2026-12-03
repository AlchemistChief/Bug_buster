export class Coffee {
    constructor(scene, group, data) {
        this.sprite = group.create(data.x, data.y, "coffee");
        this.sprite.body.setAllowGravity(false);

        scene.tweens.add({
            targets: this.sprite,
            y: data.y - 5,
            duration: 900,
            yoyo: true,
            repeat: -1
        });
    }
}
