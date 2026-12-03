export class Boss {
    constructor(scene, data) {
        this.scene = scene;
        this.minX = data.minX;
        this.maxX = data.maxX;
        this.speed = data.speed;
        this.hp = data.hp;
        this.maxHp = data.hp;
        this.defeated = false;

        this.sprite = scene.physics.add.sprite(data.x, data.y, "boss");
        this.sprite.body.setAllowGravity(false);
        this.sprite.setVelocityX(this.speed);

        this.label = scene.add.text(data.x, data.y - 42, `${data.name} [${this.hp}/${this.maxHp} HP]`, {
            fontFamily: "Courier New",
            fontSize: "12px",
            color: "#cba6f7",
            fontStyle: "bold"
        }).setOrigin(0.5);
    }

    takeDamage() {
        this.hp -= 1;
        this.sprite.setTint(0xffffff);
        this.scene.time.delayedCall(150, () => {
            if (this.sprite.active) this.sprite.clearTint();
        });

        if (this.hp <= 0) {
            this.defeated = true;
            this.sprite.destroy();
            this.label.destroy();
            return true;
        }
        return false;
    }

    update() {
        if (this.defeated || !this.sprite.active) return;

        if (this.sprite.x <= this.minX) {
            this.sprite.setVelocityX(Math.abs(this.speed));
        } else if (this.sprite.x >= this.maxX) {
            this.sprite.setVelocityX(-Math.abs(this.speed));
        }

        this.label.setPosition(this.sprite.x, this.sprite.y - 42);
        this.label.setText(`LEGACY_BOSS [${this.hp}/${this.maxHp} HP]`);
    }
}
