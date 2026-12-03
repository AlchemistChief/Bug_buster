export class InputSystem {
    constructor(scene) {
        this.scene = scene;
        this.cursors = scene.input.keyboard.createCursorKeys();
        this.keys = scene.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            space: Phaser.Input.Keyboard.KeyCodes.SPACE,
            enter: Phaser.Input.Keyboard.KeyCodes.ENTER,
            esc: Phaser.Input.Keyboard.KeyCodes.ESC,
            p: Phaser.Input.Keyboard.KeyCodes.P
        });

        // Touch-Zustände für mobile Geräte
        this.touchState = {
            left: false,
            right: false,
            jumpJustPressed: false
        };
    }

    setupTouchControls() {
        const { width, height } = this.scene.scale;
        const isTouchDevice = this.scene.sys.game.device.input.touch || width < 900;
        if (!isTouchDevice) return;

        const createBtn = (x, y, label, onDown, onUp) => {
            const btn = this.scene.add.text(x, y, label, {
                fontFamily: "Courier New",
                fontSize: "22px",
                color: "#cdd6f4",
                backgroundColor: "rgba(49, 50, 68, 0.75)",
                padding: { x: 16, y: 12 }
            })
            .setOrigin(0.5)
            .setScrollFactor(0)
            .setDepth(100)
            .setInteractive();

            btn.on("pointerdown", () => {
                btn.setStyle({ backgroundColor: "rgba(137, 180, 250, 0.85)", color: "#11111b" });
                onDown();
            });
            const reset = () => {
                btn.setStyle({ backgroundColor: "rgba(49, 50, 68, 0.75)", color: "#cdd6f4" });
                if (onUp) onUp();
            };
            btn.on("pointerup", reset);
            btn.on("pointerout", reset);
        };

        // Links / Rechts unten links
        createBtn(55, height - 42, "◀", () => { this.touchState.left = true; }, () => { this.touchState.left = false; });
        createBtn(130, height - 42, "▶", () => { this.touchState.right = true; }, () => { this.touchState.right = false; });

        // Sprung unten rechts
        createBtn(width - 65, height - 42, "▲ JUMP", () => { this.touchState.jumpJustPressed = true; }, null);
    }

    isLeftDown() {
        return this.cursors.left.isDown || this.keys.left.isDown || this.touchState.left;
    }

    isRightDown() {
        return this.cursors.right.isDown || this.keys.right.isDown || this.touchState.right;
    }

    isJumpJustPressed() {
        const touchJump = this.touchState.jumpJustPressed;
        this.touchState.jumpJustPressed = false;
        return (
            Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
            Phaser.Input.Keyboard.JustDown(this.keys.up) ||
            Phaser.Input.Keyboard.JustDown(this.keys.space) ||
            touchJump
        );
    }

    isPauseJustPressed() {
        return (
            Phaser.Input.Keyboard.JustDown(this.keys.esc) ||
            Phaser.Input.Keyboard.JustDown(this.keys.p)
        );
    }

    isStartJustPressed() {
        return (
            Phaser.Input.Keyboard.JustDown(this.keys.enter) ||
            Phaser.Input.Keyboard.JustDown(this.keys.space)
        );
    }
}
