import { GAME_SETTINGS } from "../config/gameConfig.js";

const ACHIEVEMENTS = [
    { id: "first_coffee", title: "Koffein-Junkie", desc: "Ersten Kaffee eingesammelt" },
    { id: "powerup_user", title: "Overclocked", desc: "Ein Power-Up aktiviert" },
    { id: "semester_3", title: "Halbzeit!", desc: "Praxisphase (Semester 3) erreicht" },
    { id: "boss_slayer", title: "Bug-Exterminator", desc: "Den Legacy-Boss besiegt" },
    { id: "bachelor", title: "B.Sc. Informatik", desc: "Alle 6 Semester abgeschlossen" }
];

export class AchievementSystem {
    constructor() {
        this.unlocked = this.load();
    }

    load() {
        try {
            return JSON.parse(localStorage.getItem(GAME_SETTINGS.achievementsKey) || "[]");
        } catch {
            return [];
        }
    }

    save() {
        localStorage.setItem(GAME_SETTINGS.achievementsKey, JSON.stringify(this.unlocked));
    }

    unlock(id, scene = null) {
        if (this.unlocked.includes(id)) return false;
        const ach = ACHIEVEMENTS.find(a => a.id === id);
        if (!ach) return false;

        this.unlocked.push(id);
        this.save();

        if (scene) {
            this.showBanner(scene, ach);
        }
        return true;
    }

    showBanner(scene, ach) {
        const { width } = scene.scale;
        const container = scene.add.container(width / 2, -45).setDepth(200);

        const bg = scene.add.rectangle(0, 0, 340, 44, 0x181825, 0.95)
            .setStrokeStyle(2, 0xf9e2af);
        const label = scene.add.text(0, 0, `🏆 ${ach.title}: ${ach.desc}`, {
            fontFamily: "Courier New",
            fontSize: "12px",
            color: "#f9e2af",
            fontStyle: "bold"
        }).setOrigin(0.5);

        container.add([bg, label]);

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
        return ACHIEVEMENTS.map(a => ({
            ...a,
            isUnlocked: this.unlocked.includes(a.id)
        }));
    }
}
