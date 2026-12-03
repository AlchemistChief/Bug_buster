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

        this.touchState = {
            left: false,
            right: false,
            jumpJustPressed: false
        };
        this.touchButtons = [];
    }

    setupTouchControls() {
        const isTouchDevice = Boolean(this.scene.sys.game.device.input.touch);
        if (!isTouchDevice) return;

        const { width, height } = this.scene.scale;
        const createButton = (x, y, label, onDown, onUp) => {
            const button = this.scene.add.text(x, y, label, {
                fontFamily: "Courier New",
                fontSize: "20px",
                color: "#cdd6f4",
                backgroundColor: "#313244",
                padding: { x: 15, y: 11 }
            })
                .setOrigin(0.5)
                .setScrollFactor(0)
                .setDepth(100)
                .setInteractive();

            const reset = () => {
                button.setStyle({ backgroundColor: "#313244", color: "#cdd6f4" });
                onUp?.();
            };

            button.on("pointerdown", () => {
                button.setStyle({ backgroundColor: "#89b4fa", color: "#11111b" });
                onDown();
            });
            button.on("pointerup", reset);
            button.on("pointerupoutside", reset);
            button.on("pointerout", reset);
            this.touchButtons.push(button);
        };

        createButton(55, height - 42, "◀", () => {
            this.touchState.left = true;
        }, () => {
            this.touchState.left = false;
        });
        createButton(130, height - 42, "▶", () => {
            this.touchState.right = true;
        }, () => {
            this.touchState.right = false;
        });
        createButton(width - 72, height - 42, "JUMP", () => {
            this.touchState.jumpJustPressed = true;
        });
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

    destroy() {
        this.touchButtons.forEach((button) => button.destroy());
        this.touchButtons = [];
    }
}
