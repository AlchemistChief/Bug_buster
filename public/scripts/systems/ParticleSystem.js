export class ParticleSystem {
    constructor(scene) {
        this.scene = scene;
    }

    burst(x, y, color = 0xf9e2af, count = 12) {
        for (let i = 0; i < count; i++) {
            const p = this.scene.add.rectangle(x, y, 5, 5, color);
            const angle = (Math.PI * 2 * i) / count + Math.random() * 0.4;
            const speed = 50 + Math.random() * 90;

            this.scene.tweens.add({
                targets: p,
                x: x + Math.cos(angle) * speed,
                y: y + Math.sin(angle) * speed,
                alpha: 0,
                scale: 0.2,
                duration: 420,
                ease: "Power2",
                onComplete: () => p.destroy()
            });
        }
    }

    floatingText(x, y, text, color = "#a6e3a1") {
        const msg = this.scene.add.text(x, y, text, {
            fontFamily: "Courier New",
            fontSize: "13px",
            color,
            fontStyle: "bold"
        }).setOrigin(0.5);

        this.scene.tweens.add({
            targets: msg,
            y: y - 32,
            alpha: 0,
            duration: 850,
            onComplete: () => msg.destroy()
        });
    }
}
