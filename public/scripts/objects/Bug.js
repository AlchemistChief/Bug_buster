export class Bug {
    constructor(scene, group, data) {
        this.minX = data.minX;
        this.maxX = data.maxX;
        this.speed = data.speed;

        this.sprite = group.create(data.x, data.y, "bug");
        this.sprite.body.setAllowGravity(false);
        this.sprite.setVelocityX(this.speed);

        this.label = scene.add.text(data.x, data.y - 22, data.label, {
            fontFamily: "Courier New",
            fontSize: "11px",
            color: "#f38ba8"
        }).setOrigin(0.5);
    }

    update() {
        if (!this.sprite.active) return;

        if (this.sprite.x <= this.minX) {
            this.sprite.setVelocityX(Math.abs(this.speed));
        } else if (this.sprite.x >= this.maxX) {
            this.sprite.setVelocityX(-Math.abs(this.speed));
        }

        this.label.setPosition(this.sprite.x, this.sprite.y - 22);
    }
}
