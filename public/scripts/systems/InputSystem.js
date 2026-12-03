export class InputSystem {
    constructor(scene) {
        this.cursors = scene.input.keyboard.createCursorKeys();
        this.keys = scene.input.keyboard.addKeys({
            up: Phaser.Input.Keyboard.KeyCodes.W,
            left: Phaser.Input.Keyboard.KeyCodes.A,
            right: Phaser.Input.Keyboard.KeyCodes.D,
            space: Phaser.Input.Keyboard.KeyCodes.SPACE,
            enter: Phaser.Input.Keyboard.KeyCodes.ENTER
        });
    }

    isLeftDown() {
        return this.cursors.left.isDown || this.keys.left.isDown;
    }

    isRightDown() {
        return this.cursors.right.isDown || this.keys.right.isDown;
    }

    isJumpJustPressed() {
        return (
            Phaser.Input.Keyboard.JustDown(this.cursors.up) ||
            Phaser.Input.Keyboard.JustDown(this.keys.up) ||
            Phaser.Input.Keyboard.JustDown(this.keys.space)
        );
    }

    isStartJustPressed() {
        return (
            Phaser.Input.Keyboard.JustDown(this.keys.enter) ||
            Phaser.Input.Keyboard.JustDown(this.keys.space)
        );
    }
}
