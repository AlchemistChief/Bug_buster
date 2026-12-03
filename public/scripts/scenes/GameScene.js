import { LEVELS } from "../data/levels.js";
import { GAME_SETTINGS } from "../config/gameConfig.js";
import { InputSystem } from "../systems/InputSystem.js";
import { CollisionSystem } from "../systems/CollisionSystem.js";
import { Player } from "../objects/Player.js";
import { Bug } from "../objects/Bug.js";
import { Coffee } from "../objects/Coffee.js";
import { Terminal } from "../objects/Terminal.js";

export class GameScene extends Phaser.Scene {
    constructor() {
        super("GameScene");
    }

    create() {
        this.scoreSystem = this.registry.get("scoreSystem");
        this.inputSystem = new InputSystem(this);
        this.collisionSystem = new CollisionSystem(this);
        this.quizTriggered = false;

        const levelData = LEVELS[this.scoreSystem.levelIndex];

        for (let i = 0; i < 14; i++) {
            this.add.text(15, i * 32 + 10, "01000100 01001000 01000010 01010111 // KERNEL_ACTIVE", {
                fontFamily: "Courier New",
                fontSize: "13px",
                color: "#89b4fa"
            }).setAlpha(0.06);
        }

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

        this.player = new Player(this, 50, 350);

        const bugGroup = this.physics.add.group();
        this.bugs = levelData.bugs.map(b => new Bug(this, bugGroup, b));

        const coffeeGroup = this.physics.add.group();
        levelData.coffees.forEach(c => new Coffee(this, coffeeGroup, c));

        this.terminal = new Terminal(this, levelData.goal);

        this.hudText = this.add.text(16, 12, "", {
            fontFamily: "Courier New",
            fontSize: "15px",
            color: "#cdd6f4",
            backgroundColor: "#181825",
            padding: { x: 10, y: 6 }
        });
        this.updateHUD(levelData.name);

        this.collisionSystem.setup(
            this.player,
            platforms,
            bugGroup,
            coffeeGroup,
            this.terminal,
            {
                onHitBug: () => this.handlePlayerDamage(levelData.name),
                onCollectCoffee: (coffeeSprite) => {
                    coffeeSprite.destroy();
                    this.scoreSystem.addScore(GAME_SETTINGS.coffeePoints);
                    this.updateHUD(levelData.name);
                },
                onReachTerminal: () => {
                    if (this.quizTriggered) return;
                    this.quizTriggered = true;
                    this.scene.pause();
                    this.scene.launch("QuizScene", { quizData: levelData.quiz });
                }
            }
        );
    }

    handlePlayerDamage(levelName) {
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
            `${levelName}  |  Kaffee: ${this.scoreSystem.score}  |  ECTS-Leben: ${this.scoreSystem.lives}`
        );
    }

    update() {
        this.player.update(this.inputSystem);
        this.bugs.forEach(bug => bug.update());

        if (this.player.sprite.y > this.scale.height + 30) {
            const levelData = LEVELS[this.scoreSystem.levelIndex];
            this.handlePlayerDamage(levelData.name);
        }
    }
}
