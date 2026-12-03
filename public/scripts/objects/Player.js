import { GAME_SETTINGS } from "../config/gameConfig.js";

export class Player {
    constructor(scene, x, y) {
        this.scene = scene;
        this.spawnX = x;
        this.spawnY = y;

        this.sprite = scene.physics.add.sprite(x, y, "player");
        this.sprite.setCollideWorldBounds(false);
        this.sprite.body.setGravityY(GAME_SETTINGS.gravity);
    }

    update(inputSystem) {
        if (inputSystem.isLeftDown()) {
            this.sprite.setVelocityX(-GAME_SETTINGS.playerSpeed);
        } else if (inputSystem.isRightDown()) {
            this.sprite.setVelocityX(GAME_SETTINGS.playerSpeed);
        } else {
            this.sprite.setVelocityX(0);
        }

        if (inputSystem.isJumpJustPressed() && this.sprite.body.touching.down) {
            this.sprite.setVelocityY(GAME_SETTINGS.jumpVelocity);
        }
    }

    respawn() {
        this.sprite.setPosition(this.spawnX, this.spawnY);
        this.sprite.setVelocity(0, 0);
    }
}
