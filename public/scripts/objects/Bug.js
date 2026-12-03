export class Bug {
    constructor(scene, group, data) {
        this.minX = data.minX;
        this.maxX = data.maxX;
        this.speed = Math.abs(data.speed || 60);

        this.sprite = group.create(data.x, data.y, "bug");
        this.sprite.body.setAllowGravity(false);
        this.sprite.body.setImmovable(true);
        this.sprite.body.setSize(22, 18);
        this.sprite.body.setOffset(2, 2);
        this.sprite.setVelocityX(this.speed);

        this.label = scene.add.text(data.x, data.y - 22, data.label || "BUG", {
            fontFamily: "Courier New",
            fontSize: "11px",
            color: "#f38ba8",
            backgroundColor: "#181825",
            padding: { x: 2, y: 1 }
        }).setOrigin(0.5).setDepth(5);
    }

    update() {
        if (!this.sprite.active) return;

        if (this.sprite.x <= this.minX) {
            this.sprite.x = this.minX;
            this.sprite.setVelocityX(this.speed);
        } else if (this.sprite.x >= this.maxX) {
            this.sprite.x = this.maxX;
            this.sprite.setVelocityX(-this.speed);
        }

        this.label.setPosition(this.sprite.x, this.sprite.y - 22);
    }

    destroy() {
        this.label.destroy();
        this.sprite.destroy();
    }
}
