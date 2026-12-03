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
        this.achievementSystem = this.registry.get("achievementSystem");
        this.particleSystem = new ParticleSystem(this);

        this.inputSystem = new InputSystem(this);
        this.inputSystem.setupTouchControls();
        this.collisionSystem = new CollisionSystem(this);
        this.quizTriggered = false;

        const levelData = LEVELS[this.scoreSystem.levelIndex];

        if (this.scoreSystem.levelIndex === 2) {
            this.achievementSystem.unlock("semester_3", this);
        }

        for (let i = 0; i < 14; i++) {
            this.add.text(15, i * 32 + 10, "01000100 01001000 01000010 01010111 // KERNEL_ACTIVE", {
                fontFamily: "Courier New",
                fontSize: "13px",
                color: "#89b4fa"
            }).setAlpha(0.06);
        }

        // Statische Plattformen
        const platforms = this.physics.add.staticGroup();
        levelData.platforms.forEach(p => {
            const plat = platforms.create(p.x, p.y, "platform");
            plat.setDisplaySize(p.w, p.h);
            plat.refreshBody();

            this.add.text(p.x - p.w / 2 + 8, p.y - 7, p.label, {
                fontFamily: "Courier New",
                fontSize: "11px",
                color: "#a6e3a1"
            });
        });

        // Bewegliche Plattformen
        const movingPlatformsGroup = this.physics.add.group();
        this.movingPlatforms = (levelData.movingPlatforms || []).map(
            mp => new MovingPlatform(this, movingPlatformsGroup, mp)
        );

        // Spieler
        this.player = new Player(this, 50, 350, this.soundSystem);

        // Bugs
        const bugGroup = this.physics.add.group();
        this.bugs = levelData.bugs.map(b => new Bug(this, bugGroup, b));

        // Kaffee
        const coffeeGroup = this.physics.add.group();
        levelData.coffees.forEach(c => new Coffee(this, coffeeGroup, c));

        // PowerUps
        const powerUpGroup = this.physics.add.group();
        (levelData.powerUps || []).forEach(pu => new PowerUp(this, powerUpGroup, pu));

        // Optionaler Endboss
        this.boss = levelData.boss ? new Boss(this, levelData.boss) : null;

        // Ziel-Terminal (gesperrt, solange Boss lebt)
        this.terminal = new Terminal(this, levelData.goal, Boolean(this.boss));

        // HUD
        this.hudText = this.add.text(12, 10, "", {
            fontFamily: "Courier New",
            fontSize: "14px",
            color: "#cdd6f4",
            backgroundColor: "#181825",
            padding: { x: 10, y: 5 }
        }).setDepth(50);
        this.updateHUD(levelData.name);

        // Pause-Button oben rechts
        const pauseBtn = this.add.text(this.scale.width - 14, 10, "[ ⏸ PAUSE ]", {
            fontFamily: "Courier New",
            fontSize: "13px",
            color: "#89b4fa",
            backgroundColor: "#181825",
            padding: { x: 8, y: 5 }
        }).setOrigin(1, 0).setDepth(50).setInteractive({ useHandCursor: true });

        pauseBtn.on("pointerdown", () => {
            this.scene.pause();
            this.scene.launch("PauseScene");
        });

        // Kollisionen verbinden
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
                    this.particleSystem.burst(coffeeSprite.x, coffeeSprite.y, 0xf9e2af, 10);
                    this.particleSystem.floatingText(coffeeSprite.x, coffeeSprite.y, "+10", "#f9e2af");
                    coffeeSprite.destroy();
                    this.soundSystem.playCollect();
                    this.scoreSystem.addScore(GAME_SETTINGS.coffeePoints);
                    this.achievementSystem.unlock("first_coffee", this);
                    this.updateHUD(levelData.name);
                },
                onCollectPowerUp: (puSprite) => {
                    const type = puSprite.getData("powerType");
                    const label = puSprite.getData("powerLabel");
                    const labelObj = puSprite.getData("labelObj");

                    this.particleSystem.burst(puSprite.x, puSprite.y, 0x94e2d5, 16);
                    this.particleSystem.floatingText(puSprite.x, puSprite.y, label, "#94e2d5");
                    if (labelObj) labelObj.destroy();
                    puSprite.destroy();

                    this.soundSystem.playPowerUp();
                    this.achievementSystem.unlock("powerup_user", this);

                    if (type === "shield") this.player.activateShield();
                    else if (type === "speed") this.player.activateSpeedBoost();
                    else if (type === "life") this.scoreSystem.addLife();

                    this.updateHUD(levelData.name);
                },
                onCollideBoss: (boss) => {
                    if (boss.defeated) return;
                    // Prüfen ob Spieler von oben auf den Boss springt
                    const isStomp = this.player.sprite.body.velocity.y > 0 &&
                                    this.player.sprite.y < boss.sprite.y - 18;

                    if (isStomp) {
                        this.player.sprite.setVelocityY(-340);
                        this.soundSystem.playBossStomp();
                        this.particleSystem.burst(boss.sprite.x, boss.sprite.y, 0xcba6f7, 18);
                        const killed = boss.takeDamage();
                        if (killed) {
                            this.scoreSystem.addScore(100);
                            this.achievementSystem.unlock("boss_slayer", this);
                            this.terminal.unlock();
                            this.particleSystem.floatingText(boss.sprite.x, boss.sprite.y, "BOSS BESIEGT! +100", "#a6e3a1");
                        }
                        this.updateHUD(levelData.name);
                    } else {
                        this.handlePlayerDamage(levelData.name);
                    }
                },
                onReachTerminal: () => {
                    if (this.terminal.locked) {
                        this.particleSystem.floatingText(this.terminal.sprite.x, this.terminal.sprite.y - 40, "Besiege erst den Boss!", "#f38ba8");
                        return;
                    }
                    if (this.quizTriggered) return;
                    this.quizTriggered = true;
                    this.scene.pause();

                    const pool = levelData.quizPool;
                    const randomQuiz = pool[Math.floor(Math.random() * pool.length)];
                    this.scene.launch("QuizScene", { quizData: randomQuiz });
                }
            }
        );
    }

    handlePlayerDamage(levelName) {
        if (this.player.invulnerable) return;

        // Wenn Schild aktiv ist, fängt es den Treffer ab
        if (this.player.hasShield) {
            this.player.hasShield = false;
            this.player.triggerBriefInvulnerability(1400);
            this.soundSystem.playHit();
            this.particleSystem.floatingText(this.player.sprite.x, this.player.sprite.y, "SCHILD ABSORBIERT!", "#94e2d5");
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
        this.hudText.setText(
            `${levelName} | Kaffee: ${this.scoreSystem.score} | ECTS: ${this.scoreSystem.lives}`
        );
    }

    update(time, delta) {
        if (this.inputSystem.isPauseJustPressed()) {
            this.scene.pause();
            this.scene.launch("PauseScene");
            return;
        }

        this.player.update(this.inputSystem);
        this.bugs.forEach(bug => bug.update());
        this.movingPlatforms.forEach(mp => mp.update(delta));
        if (this.boss) this.boss.update();

        // Absturz nach unten abfangen (ignoriert Schild)
        if (this.player.sprite.y > this.scale.height + 30) {
            this.player.hasShield = false;
            const levelData = LEVELS[this.scoreSystem.levelIndex];
            this.handlePlayerDamage(levelData.name);
        }
    }
}
