export class MovingPlatform {
    constructor(scene, group, data) {
        this.scene = scene;
        this.data = data;
        this.direction = 1;

        this.sprite = group.create(data.x, data.y, "platform");
        this.sprite.setDisplaySize(data.w, data.h);
        this.sprite.body.setAllowGravity(false);
        this.sprite.body.setImmovable(true);
        this.sprite.body.updateFromGameObject();

        this.label = scene.add.text(data.x, data.y, data.label || "MOVING_PLATFORM", {
            fontFamily: "Courier New",
            fontSize: "10px",
            color: "#89dceb",
            backgroundColor: "#181825",
            padding: { x: 3, y: 1 }
        }).setOrigin(0.5).setDepth(4);
    }

    update(delta) {
        if (!this.sprite.active) return;

        const dt = Math.min(Math.max(delta, 0), 50) / 1000;
        const horizontal = this.data.axis === "x";
        const min = horizontal ? this.data.minX : this.data.minY;
        const max = horizontal ? this.data.maxX : this.data.maxY;
        const coordinate = horizontal ? this.sprite.x : this.sprite.y;
        const speed = Math.max(0, Number(this.data.speed) || 0);

        let next = coordinate + speed * this.direction * dt;
        if (next >= max) {
            next = max;
            this.direction = -1;
        } else if (next <= min) {
            next = min;
            this.direction = 1;
        }

        if (horizontal) this.sprite.x = next;
        else this.sprite.y = next;

        // The body follows the manually moved GameObject before the next
        // Arcade step; the platform itself remains immovable to collisions.
        this.sprite.body.updateFromGameObject();
        this.label.setPosition(this.sprite.x, this.sprite.y - this.data.h / 2 - 9);
    }

    destroy() {
        this.label.destroy();
        this.sprite.destroy();
    }
}
