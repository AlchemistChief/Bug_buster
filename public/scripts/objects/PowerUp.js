export class PowerUp {
    constructor(scene, group, data) {
        this.sprite = group.create(data.x, data.y, "powerup");
        this.sprite.body.setAllowGravity(false);
        this.sprite.setData("powerType", data.type);
        this.sprite.setData("powerLabel", data.label);

        this.label = scene.add.text(data.x, data.y - 20, data.label, {
            fontFamily: "Courier New",
            fontSize: "10px",
            color: "#94e2d5"
        }).setOrigin(0.5);

        this.sprite.setData("labelObj", this.label);

        scene.tweens.add({
            targets: [this.sprite, this.label],
            y: "-=6",
            duration: 750,
            yoyo: true,
            repeat: -1
        });
    }
}
