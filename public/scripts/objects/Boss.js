export class Boss {
    constructor(scene, data) {
        this.scene = scene;
        this.minX = data.minX;
        this.maxX = data.maxX;
        this.speed = Math.abs(data.speed || 80);
        this.hp = data.hp || 3;
        this.maxHp = this.hp;
        this.defeated = false;
        this.lastDamageAt = -Infinity;
        this.damageCooldownMs = 320;

        this.sprite = scene.physics.add.sprite(data.x, data.y, "boss");
        this.sprite.body.setAllowGravity(false);
        this.sprite.body.setImmovable(true);
        this.sprite.body.setSize(50, 52);
        this.sprite.body.setOffset(7, 6);
        this.sprite.setVelocityX(this.speed);

        scene.tweens.add({
            targets: this.sprite,
            scaleY: 1.04,
            scaleX: 0.98,
            duration: 450,
            yoyo: true,
            repeat: -1
        });

        this.label = scene.add.text(data.x, data.y - 46, `${data.name || "LEGACY_BOSS"} [${this.hp}/${this.maxHp} HP]`, {
            fontFamily: "Courier New",
            fontSize: "11px",
            color: "#cba6f7",
            fontStyle: "bold",
            backgroundColor: "#181825",
            padding: { x: 4, y: 2 }
        }).setOrigin(0.5).setDepth(5);
    }

    takeDamage() {
        if (this.defeated || this.scene.time.now - this.lastDamageAt < this.damageCooldownMs) {
            return false;
        }

        this.lastDamageAt = this.scene.time.now;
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
            this.sprite.x = this.minX;
            this.sprite.setVelocityX(this.speed);
        } else if (this.sprite.x >= this.maxX) {
            this.sprite.x = this.maxX;
            this.sprite.setVelocityX(-this.speed);
        }

        this.label.setPosition(this.sprite.x, this.sprite.y - 46);
        this.label.setText(`LEGACY_BOSS [${this.hp}/${this.maxHp} HP]`);
    }
}
