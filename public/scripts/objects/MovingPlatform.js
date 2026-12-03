export class MovingPlatform {
    constructor(scene, group, data) {
        this.data = data;
        this.direction = 1;

        this.sprite = group.create(data.x, data.y, "platform");
        this.sprite.setDisplaySize(data.w, data.h);
        this.sprite.refreshBody();
        this.sprite.body.setAllowGravity(false);
        this.sprite.body.setImmovable(true);

        this.label = scene.add.text(data.x, data.y, data.label, {
            fontFamily: "Courier New",
            fontSize: "10px",
            color: "#89dceb"
        }).setOrigin(0.5);
    }

    update(delta) {
        const dt = delta / 1000;
        if (this.data.axis === "x") {
            this.sprite.x += this.data.speed * this.direction * dt;
            if (this.sprite.x >= this.data.maxX) this.direction = -1;
            if (this.sprite.x <= this.data.minX) this.direction = 1;
        } else {
            this.sprite.y += this.data.speed * this.direction * dt;
            if (this.sprite.y >= this.data.maxY) this.direction = -1;
            if (this.sprite.y <= this.data.minY) this.direction = 1;
        }
        this.sprite.body.updateFromGameObject();
        this.label.setPosition(this.sprite.x, this.sprite.y);
    }
}
