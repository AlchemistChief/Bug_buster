export class Bug {
    constructor(scene, group, data) {
        this.scene = scene;
        this.minX = data.minX;
        this.maxX = data.maxX;
        this.speed = Math.abs(data.speed || 60);
        this.animTimer = 0;
        this.walkFrame = false;

        this.sprite = group.create(data.x, data.y, "bug");
        this.sprite.body.setAllowGravity(false);
        this.sprite.body.setImmovable(true);
        this.sprite.body.setSize(24, 18);
        this.sprite.body.setOffset(3, 3);
        this.sprite.setVelocityX(this.speed);

        this.label = scene.add.text(data.x, data.y - 22, data.label || "BUG", {
            fontFamily: "Courier New",
            fontSize: "11px",
            color: "#f38ba8",
            backgroundColor: "#181825",
            padding: { x: 3, y: 1 }
        }).setOrigin(0.5).setDepth(5);
    }

    update(delta = 16.667) {
        if (!this.sprite.active) return;

        if (this.sprite.x <= this.minX) {
            this.sprite.x = this.minX;
            this.sprite.setVelocityX(this.speed);
            if (typeof this.sprite.setFlipX === "function") this.sprite.setFlipX(false);
        } else if (this.sprite.x >= this.maxX) {
            this.sprite.x = this.maxX;
            this.sprite.setVelocityX(-this.speed);
            if (typeof this.sprite.setFlipX === "function") this.sprite.setFlipX(true);
        }

        if (typeof this.sprite.setTexture === "function") {
            this.animTimer += delta;
            if (this.animTimer >= 160) {
                this.animTimer = 0;
                this.walkFrame = !this.walkFrame;
                this.sprite.setTexture(this.walkFrame ? "bug_walk" : "bug");
            }
        }

        this.label.setPosition(this.sprite.x, this.sprite.y - 22);
    }

    destroy() {
        this.label.destroy();
        this.sprite.destroy();
    }
}
