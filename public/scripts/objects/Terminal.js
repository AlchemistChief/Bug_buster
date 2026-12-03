export class Terminal {
    constructor(scene, data) {
        this.sprite = scene.physics.add.sprite(data.x, data.y, "terminal");
        this.sprite.body.setAllowGravity(false);
        this.sprite.body.setImmovable(true);

        this.label = scene.add.text(data.x, data.y - 32, "FIREWALL", {
            fontFamily: "Courier New",
            fontSize: "11px",
            color: "#a6e3a1",
            fontStyle: "bold"
        }).setOrigin(0.5);
    }
}
