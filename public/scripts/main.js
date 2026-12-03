import { GAME_SETTINGS } from "./config/gameConfig.js";
import { ScoreSystem } from "./systems/ScoreSystem.js";
import { SoundSystem } from "./systems/SoundSystem.js";
import { AchievementSystem } from "./systems/AchievementSystem.js";
import { BootScene } from "./scenes/BootScene.js";
import { MainMenuScene } from "./scenes/MainMenuScene.js";
import { TutorialScene } from "./scenes/TutorialScene.js";
import { GameScene } from "./scenes/GameScene.js";
import { PauseScene } from "./scenes/PauseScene.js";
import { QuizScene } from "./scenes/QuizScene.js";
import { GameOverScene } from "./scenes/GameOverScene.js";

const config = {
    type: Phaser.AUTO,
    parent: "game-container",
    width: GAME_SETTINGS.width,
    height: GAME_SETTINGS.height,
    backgroundColor: "#11111b",
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
    physics: {
        default: "arcade",
        arcade: {
            debug: false
        }
    },
    scene: [
        BootScene,
        MainMenuScene,
        TutorialScene,
        GameScene,
        PauseScene,
        QuizScene,
        GameOverScene
    ]
};

const game = new Phaser.Game(config);
game.registry.set("scoreSystem", new ScoreSystem());
game.registry.set("soundSystem", new SoundSystem());
game.registry.set("achievementSystem", new AchievementSystem());
