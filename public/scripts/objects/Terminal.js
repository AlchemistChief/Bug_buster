export class Terminal {
    constructor(scene, data, locked = false) {
        this.locked = locked;
        this.sprite = scene.physics.add.sprite(data.x, data.y, "terminal");
        this.sprite.body.setAllowGravity(false);
        this.sprite.body.setImmovable(true);
        this.sprite.body.setSize(26, 40);
        this.sprite.body.setOffset(3, 3);
        this.sprite.setDepth(3);

        if (this.locked) this.sprite.setAlpha(0.35);

        this.label = scene.add.text(data.x, data.y - 32, locked ? "BOSS-LOCK" : "FIREWALL", {
            fontFamily: "Courier New",
            fontSize: "11px",
            color: locked ? "#f38ba8" : "#a6e3a1",
            fontStyle: "bold",
            backgroundColor: "#181825",
            padding: { x: 3, y: 1 }
        }).setOrigin(0.5).setDepth(5);
    }

    unlock() {
        this.locked = false;
        this.sprite.setAlpha(1);
        this.label.setText("FIREWALL");
        this.label.setColor("#a6e3a1");
    }
}
