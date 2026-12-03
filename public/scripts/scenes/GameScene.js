import { LEVELS } from "../data/levels.js";
import { GAME_SETTINGS } from "../config/gameConfig.js";
import { InputSystem } from "../systems/InputSystem.js";
import { CollisionSystem } from "../systems/CollisionSystem.js";
import { ParticleSystem } from "../systems/ParticleSystem.js";
import { Player } from "../objects/Player.js";
import { Bug } from "../objects/Bug.js";
import { MovingPlatform } from "../objects/MovingPlatform.js";
import { PowerUp } from "../objects/PowerUp.js";
import { Boss } from "../objects/Boss.js";
import { Coffee } from "../objects/Coffee.js";
import { Terminal } from "../objects/Terminal.js";

export class GameScene extends Phaser.Scene {
    constructor() {
        super("GameScene");
    }

    create() {
        this.scoreSystem = this.registry.get("scoreSystem");
        this.soundSystem = this.registry.get("soundSystem");
        this.soundSystem.startBackgroundMusic();
        this.achievementSystem = this.registry.get("achievementSystem");
        this.particleSystem = new ParticleSystem(this);
        this.inputSystem = new InputSystem(this);
        this.inputSystem.setupTouchControls();
        this.collisionSystem = new CollisionSystem(this);
        this.quizTriggered = false;
        this.terminalHintAt = -Infinity;

        const levelData = LEVELS[this.scoreSystem.levelIndex];
        if (!levelData) {
            this.scene.start("GameOverScene", { won: true });
            return;
        }

        if (this.scoreSystem.levelIndex === 3) {
            this.achievementSystem.unlock("semester_4", this);
        }

        // Subtle code texture behind the actual level objects.
        for (let row = 0; row < 14; row++) {
            this.add.text(15, row * 32 + 10, "01000100 01001000 01000010 01010111 // KERNEL_ACTIVE", {
                fontFamily: "Courier New",
                fontSize: "13px",
                color: "#89b4fa"
            }).setAlpha(0.055).setDepth(-10);
        }

        const platforms = this.physics.add.staticGroup();
        levelData.platforms.forEach((platformData) => {
            const platform = platforms.create(platformData.x, platformData.y, "platform");
            platform.setDisplaySize(platformData.w, platformData.h);
            platform.refreshBody();

            this.add.text(
                platformData.x - platformData.w / 2 + 8,
                platformData.y - platformData.h / 2 - 13,
                platformData.label || "",
                {
                    fontFamily: "Courier New",
                    fontSize: "10px",
                    color: "#a6e3a1",
                    backgroundColor: "#181825",
                    padding: { x: 2, y: 1 }
                }
            ).setDepth(2);
        });

        const movingPlatformsGroup = this.physics.add.group({
            allowGravity: false,
            immovable: true
        });
        this.movingPlatforms = (levelData.movingPlatforms || []).map(
            (platformData) => new MovingPlatform(this, movingPlatformsGroup, platformData)
        );

        // Spawn safely above the starting floor; Arcade Physics settles the
        // player onto the platform without starting inside its collision body.
        this.player = new Player(this, 50, 390, this.soundSystem);

        const bugGroup = this.physics.add.group({ allowGravity: false, immovable: true });
        this.bugs = (levelData.bugs || []).map((bugData) => new Bug(this, bugGroup, bugData));

        const coffeeGroup = this.physics.add.group({ allowGravity: false, immovable: true });
        (levelData.coffees || []).forEach((coffeeData) => new Coffee(this, coffeeGroup, coffeeData));

        const powerUpGroup = this.physics.add.group({ allowGravity: false, immovable: true });
        (levelData.powerUps || []).forEach((powerUpData) => new PowerUp(this, powerUpGroup, powerUpData));

        this.boss = levelData.boss ? new Boss(this, levelData.boss) : null;
        this.terminal = new Terminal(this, levelData.goal, Boolean(this.boss));

        this.hudText = this.add.text(12, 10, "", {
            fontFamily: "Courier New",
            fontSize: "13px",
            color: "#cdd6f4",
            backgroundColor: "#181825",
            padding: { x: 9, y: 5 }
        }).setDepth(50);
        this.updateHUD(levelData.name);

        const pauseButton = this.add.text(this.scale.width - 14, 10, "[ PAUSE ]", {
            fontFamily: "Courier New",
            fontSize: "13px",
            color: "#89b4fa",
            backgroundColor: "#181825",
            padding: { x: 8, y: 5 }
        }).setOrigin(1, 0).setDepth(50).setInteractive({ useHandCursor: true });

        pauseButton.on("pointerdown", () => this.openPauseMenu());

        this.collisionSystem.setup(
            this.player,
            platforms,
            movingPlatformsGroup,
            bugGroup,
            coffeeGroup,
            powerUpGroup,
            this.terminal,
            this.boss,
            {
                onHitBug: () => this.handlePlayerDamage(levelData.name),

                onCollectCoffee: (coffeeSprite) => {
                    if (!coffeeSprite.active) return;
                    this.particleSystem.burst(coffeeSprite.x, coffeeSprite.y, 0xf9e2af, 10);
                    this.particleSystem.floatingText(coffeeSprite.x, coffeeSprite.y, "+10", "#f9e2af");
                    coffeeSprite.destroy();
                    this.soundSystem.playCollect();
                    this.scoreSystem.addScore(GAME_SETTINGS.coffeePoints);
                    this.achievementSystem.unlock("first_coffee", this);
                    this.updateHUD(levelData.name);
                },

                onCollectPowerUp: (powerUpSprite) => {
                    if (!powerUpSprite.active) return;
                    const type = powerUpSprite.getData("powerType");
                    const label = powerUpSprite.getData("powerLabel");
                    const labelObject = powerUpSprite.getData("labelObj");

                    this.particleSystem.burst(powerUpSprite.x, powerUpSprite.y, 0x94e2d5, 16);
                    this.particleSystem.floatingText(powerUpSprite.x, powerUpSprite.y, label, "#94e2d5");
                    labelObject?.destroy();
                    powerUpSprite.destroy();

                    this.soundSystem.playPowerUp();
                    this.achievementSystem.unlock("powerup_user", this);

                    if (type === "shield") this.player.activateShield();
                    else if (type === "speed") this.player.activateSpeedBoost();
                    else if (type === "life") this.scoreSystem.addLife();
                    this.updateHUD(levelData.name);
                },

                onCollideBoss: (boss) => {
                    if (boss.defeated) return;

                    const playerBody = this.player.sprite.body;
                    const isStomp = playerBody.velocity.y > 0 &&
                        playerBody.bottom <= boss.sprite.body.top + 13;

                    if (isStomp) {
                        playerBody.setVelocityY(-350);
                        this.player.triggerBriefInvulnerability(420);
                        this.soundSystem.playBossStomp();
                        this.particleSystem.burst(boss.sprite.x, boss.sprite.y, 0xcba6f7, 18);
                        const defeated = boss.takeDamage();

                        if (defeated) {
                            this.scoreSystem.addScore(100);
                            this.achievementSystem.unlock("boss_slayer", this);
                            this.terminal.unlock();
                            this.particleSystem.floatingText(
                                boss.sprite.x,
                                boss.sprite.y,
                                "BOSS BESIEGT! +100",
                                "#a6e3a1"
                            );
                        }
                        this.updateHUD(levelData.name);
                    } else {
                        this.handlePlayerDamage(levelData.name);
                    }
                },

                onReachTerminal: () => {
                    if (this.terminal.locked) {
                        if (this.time.now - this.terminalHintAt > 1400) {
                            this.terminalHintAt = this.time.now;
                            this.particleSystem.floatingText(
                                this.terminal.sprite.x,
                                this.terminal.sprite.y - 40,
                                "Besiege erst den Boss!",
                                "#f38ba8"
                            );
                        }
                        return;
                    }
                    if (this.quizTriggered) return;

                    this.quizTriggered = true;
                    this.scene.pause();
                    const quizPool = levelData.quizPool || [];
                    if (quizPool.length === 0) {
                        this.scene.start("GameOverScene", { won: false });
                        return;
                    }
                    const quiz = quizPool[Math.floor(Math.random() * quizPool.length)];
                    this.scene.launch("QuizScene", { quizData: quiz });
                }
            }
        );

        this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
            this.inputSystem.destroy();
            this.movingPlatforms.forEach((platform) => platform.destroy());
        });
    }

    openPauseMenu() {
        this.scene.pause();
        this.scene.launch("PauseScene");
    }

    handlePlayerDamage(levelName, forcedRespawn = false) {
        if (!this.player?.sprite?.active || this.player.invulnerable) return;

        if (this.player.hasShield) {
            this.player.hasShield = false;
            this.soundSystem.playHit();
            this.particleSystem.floatingText(
                this.player.sprite.x,
                this.player.sprite.y,
                "SCHILD ABSORBIERT!",
                "#94e2d5"
            );
            if (forcedRespawn) {
                this.player.respawn();
            } else {
                this.player.triggerBriefInvulnerability(1400);
            }
            return;
        }

        this.soundSystem.playHit();
        this.particleSystem.burst(this.player.sprite.x, this.player.sprite.y, 0xf38ba8, 15);
        const remainingLives = this.scoreSystem.loseLife();
        this.updateHUD(levelName);

        if (remainingLives <= 0) {
            this.scene.start("GameOverScene", { won: false });
        } else {
            this.player.respawn();
        }
    }

    updateHUD(levelName) {
        if (!this.hudText) return;
        this.hudText.setText(
            `${levelName} | Kaffee: ${this.scoreSystem.score} | Leben: ${this.scoreSystem.lives}`
        );
    }

    update(_time, delta) {
        if (this.inputSystem.isPauseJustPressed()) {
            this.openPauseMenu();
            return;
        }

        // Move platforms first so Player.update can apply their frame delta.
        this.movingPlatforms.forEach((platform) => platform.update(delta));
        this.player.update(this.inputSystem, delta);
        this.bugs.forEach((bug) => bug.update());
        if (this.boss) this.boss.update();

        if (this.player.sprite.y > this.scale.height + 40) {
            this.handlePlayerDamage(LEVELS[this.scoreSystem.levelIndex].name, true);
        }
    }
}
