import { GAME_SETTINGS } from "../config/gameConfig.js";

const ACHIEVEMENTS = [
    { id: "first_coffee", title: "Koffein-Junkie", desc: "Ersten Kaffee eingesammelt" },
    { id: "powerup_user", title: "Overclocked", desc: "Ein Power-Up aktiviert" },
    { id: "semester_4", title: "Halbzeit!", desc: "Semester 4 erreicht" },
    { id: "boss_slayer", title: "Bug-Exterminator", desc: "Den Legacy-Boss besiegt" },
    { id: "bachelor", title: "B.Sc. Informatik", desc: "Alle 8 Semester abgeschlossen" }
];

export class AchievementSystem {
    constructor() {
        this.unlocked = this.load();
    }

    load() {
        try {
            const value = JSON.parse(localStorage.getItem(GAME_SETTINGS.achievementsKey) || "[]");
            return Array.isArray(value)
                ? value.filter((id) => ACHIEVEMENTS.some((achievement) => achievement.id === id))
                : [];
        } catch {
            return [];
        }
    }

    save() {
        try {
            localStorage.setItem(GAME_SETTINGS.achievementsKey, JSON.stringify(this.unlocked));
        } catch {
            // Achievements still work for the current session without storage.
        }
    }

    unlock(id, scene = null) {
        if (this.unlocked.includes(id)) return false;
        const achievement = ACHIEVEMENTS.find((item) => item.id === id);
        if (!achievement) return false;

        this.unlocked.push(id);
        this.save();
        if (scene) this.showBanner(scene, achievement);
        return true;
    }

    showBanner(scene, achievement) {
        const { width } = scene.scale;
        const container = scene.add.container(width / 2, -45).setDepth(200);
        const background = scene.add.rectangle(0, 0, 340, 44, 0x181825, 0.95)
            .setStrokeStyle(2, 0xf9e2af);
        const label = scene.add.text(0, 0, `🏆 ${achievement.title}: ${achievement.desc}`, {
            fontFamily: "Courier New",
            fontSize: "12px",
            color: "#f9e2af",
            fontStyle: "bold",
            wordWrap: { width: 320 },
            align: "center"
        }).setOrigin(0.5);

        container.add([background, label]);
        scene.tweens.add({
            targets: container,
            y: 36,
            duration: 350,
            yoyo: true,
            hold: 2200,
            onComplete: () => container.destroy()
        });
    }

    getAllWithStatus() {
        return ACHIEVEMENTS.map((achievement) => ({
            ...achievement,
            isUnlocked: this.unlocked.includes(achievement.id)
        }));
    }
}
