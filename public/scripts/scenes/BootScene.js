export class BootScene extends Phaser.Scene {
    constructor() {
        super("BootScene");
    }

    create() {
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });

        // --- 1. DHBW-STUDENT (2 Frames für Laufanimation, 28x32 px) ---
        const drawStudent = (textureKey, stepOffset) => {
            graphics.clear();

            // Rucksack (hinten links)
            graphics.fillStyle(0x45475a, 1);
            graphics.fillRoundedRect(2, 13, 6, 11, 2);
            graphics.fillStyle(0x313244, 1);
            graphics.fillRect(3, 15, 4, 3);

            // Beine & Sneaker (animiert über stepOffset)
            graphics.fillStyle(0x1e293b, 1); // Dunkle Jeans
            graphics.fillRect(9, 23, 4, 6 + stepOffset);
            graphics.fillRect(15, 23, 4, 6 - stepOffset);
            graphics.fillStyle(0xf5e0dc, 1); // Weiße Sneaker-Sohlen
            graphics.fillRect(8, 28 + stepOffset, 6, 3);
            graphics.fillRect(14, 28 - stepOffset, 6, 3);

            // Blauer DHBW-Hoodie (Torso)
            graphics.fillStyle(0x3b82f6, 1);
            graphics.fillRoundedRect(7, 12, 14, 12, 3);
            // Hoodie-Kapuze im Nacken & Kängurutasche
            graphics.fillStyle(0x2563eb, 1);
            graphics.fillRoundedRect(6, 11, 5, 5, 2);
            graphics.fillRect(10, 18, 8, 5);
            // Weiße Hoodie-Kordeln
            graphics.fillStyle(0xf8fafc, 1);
            graphics.fillRect(12, 13, 1, 4);
            graphics.fillRect(15, 13, 1, 4);

            // Kopf & Hautton
            graphics.fillStyle(0xf5cba7, 1);
            graphics.fillRoundedRect(8, 3, 12, 10, 3);

            // Stylische Haare
            graphics.fillStyle(0x4a2c18, 1);
            graphics.fillRoundedRect(7, 1, 14, 5, 2);
            graphics.fillRect(7, 4, 3, 4);

            // Nerd-Brille mit Glanz
            graphics.fillStyle(0x11111b, 1);
            graphics.fillRect(11, 6, 4, 3);
            graphics.fillRect(16, 6, 4, 3);
            graphics.fillRect(15, 7, 1, 1); // Nasensteg
            graphics.fillStyle(0x94e2d5, 0.85);
            graphics.fillRect(12, 7, 2, 1);
            graphics.fillRect(17, 7, 2, 1);

            // Kleiner aufgeklappter Laptop in der Hand (rechts)
            graphics.fillStyle(0x94a3b8, 1);
            graphics.fillRect(18, 17, 8, 2); // Tastatur
            graphics.fillStyle(0xcbd5e1, 1);
            graphics.fillRect(23, 12, 2, 6); // Bildschirm-Deckel
            graphics.fillStyle(0xa6e3a1, 1);
            graphics.fillRect(22, 13, 1, 4); // Grünes Code-Leuchten

            graphics.generateTexture(textureKey, 28, 32);
        };

        drawStudent("player", 0);
        drawStudent("player_walk", 2);

        // --- 2. KÄFER-MONSTER / BUG (2 Frames, 30x24 px) ---
        const drawBugMonster = (textureKey, legShift) => {
            graphics.clear();

            // Fühler (Antennen)
            graphics.lineStyle(2, 0xf38ba8, 1);
            graphics.beginPath();
            graphics.moveTo(10, 6);
            graphics.lineTo(6 - legShift, 1);
            graphics.moveTo(20, 6);
            graphics.lineTo(24 + legShift, 1);
            graphics.strokePath();

            // Krabbel-Beinchen (3 pro Seite)
            graphics.lineStyle(2, 0xd20f39, 1);
            for (let i = 0; i < 3; i++) {
                const bx = 8 + i * 7;
                const offset = (i % 2 === 0 ? legShift : -legShift);
                graphics.beginPath();
                graphics.moveTo(bx, 18);
                graphics.lineTo(bx - 3 + offset, 23);
                graphics.strokePath();
            }

            // Gepanzerter Käfer-Rücken
            graphics.fillStyle(0xe64553, 1);
            graphics.fillRoundedRect(4, 5, 22, 14, 7);
            // Panzer-Segmentlinie & Warn-Punkte
            graphics.fillStyle(0x881337, 1);
            graphics.fillRect(14, 5, 2, 14);
            graphics.fillCircle(9, 10, 2);
            graphics.fillCircle(21, 10, 2);

            // Böse glühende Augen
            graphics.fillStyle(0xf9e2af, 1);
            graphics.fillRect(8, 13, 4, 3);
            graphics.fillRect(18, 13, 4, 3);
            graphics.fillStyle(0x11111b, 1);
            graphics.fillRect(9, 14, 2, 2);
            graphics.fillRect(19, 14, 2, 2);

            graphics.generateTexture(textureKey, 30, 24);
        };

        drawBugMonster("bug", 0);
        drawBugMonster("bug_walk", 2);

        // --- 3. LEGACY MONOLITH BOSS (64x64 px) ---
        graphics.clear();
        // Server-Monolith-Gehäuse mit dunkler Rüstung
        graphics.fillStyle(0x1e1e2e, 1);
        graphics.fillRoundedRect(4, 6, 56, 54, 8);
        graphics.lineStyle(3, 0xcba6f7, 1);
        graphics.strokeRoundedRect(4, 6, 56, 54, 8);

        // Kronen-Spikes oben (Mainframe-Kühlrippen)
        graphics.fillStyle(0xcba6f7, 1);
        graphics.fillRect(10, 0, 6, 6);
        graphics.fillRect(29, 0, 6, 6);
        graphics.fillRect(48, 0, 6, 6);

        // Wütende Cyber-Augen
        graphics.fillStyle(0xf38ba8, 1);
        graphics.fillRect(12, 16, 14, 7);
        graphics.fillRect(38, 16, 14, 7);
        graphics.fillStyle(0xf9e2af, 1);
        graphics.fillRect(16, 18, 6, 3);
        graphics.fillRect(42, 18, 6, 3);

        // Zähne / Error-Matrix-Mund
        graphics.fillStyle(0x11111b, 1);
        graphics.fillRect(14, 32, 36, 12);
        graphics.fillStyle(0xf38ba8, 1);
        for (let tx = 16; tx <= 44; tx += 7) {
            graphics.fillRect(tx, 32, 4, 4);
            graphics.fillRect(tx + 2, 40, 4, 4);
        }

        // Status-LEDs unten
        graphics.fillStyle(0xa6e3a1, 1);
        graphics.fillCircle(16, 52, 2.5);
        graphics.fillStyle(0xf9e2af, 1);
        graphics.fillCircle(24, 52, 2.5);
        graphics.fillStyle(0xf38ba8, 1);
        graphics.fillCircle(32, 52, 2.5);
        graphics.generateTexture("boss", 64, 64);

        // --- 4. POWER-UP KRISTALL / CHIP (26x26 px) ---
        graphics.clear();
        graphics.fillStyle(0x94e2d5, 0.35);
        graphics.fillCircle(13, 13, 12);
        graphics.fillStyle(0x94e2d5, 1);
        graphics.fillRoundedRect(4, 4, 18, 18, 5);
        graphics.fillStyle(0x11111b, 1);
        graphics.fillRect(11, 7, 4, 12);
        graphics.fillRect(7, 11, 12, 4);
        graphics.generateTexture("powerup", 26, 26);

        // --- 5. KAFFEEBECHER MIT DAMPF (24x26 px) ---
        graphics.clear();
        // Dampf-Wölkchen
        graphics.lineStyle(1.5, 0xffffff, 0.7);
        graphics.beginPath();
        graphics.moveTo(8, 6);
        graphics.lineTo(8, 2);
        graphics.moveTo(13, 5);
        graphics.lineTo(13, 1);
        graphics.strokePath();
        // Becher
        graphics.fillStyle(0xf9e2af, 1);
        graphics.fillRoundedRect(3, 8, 15, 16, 3);
        graphics.fillStyle(0x7c2d12, 1); // Kaffeefüllung
        graphics.fillRect(5, 9, 11, 3);
        // Henkel
        graphics.lineStyle(2.5, 0xf9e2af, 1);
        graphics.strokeCircle(19, 16, 4);
        graphics.generateTexture("coffee", 25, 26);

        // --- 6. FIREWALL TERMINAL (36x50 px) ---
        graphics.clear();
        graphics.fillStyle(0x1e293b, 1);
        graphics.fillRoundedRect(2, 2, 32, 46, 4);
        graphics.lineStyle(2, 0xa6e3a1, 1);
        graphics.strokeRoundedRect(2, 2, 32, 46, 4);
        // Monitor-Screen
        graphics.fillStyle(0x0f172a, 1);
        graphics.fillRect(6, 6, 24, 22);
        graphics.fillStyle(0xa6e3a1, 1);
        graphics.fillRect(9, 10, 14, 2);
        graphics.fillRect(9, 15, 18, 2);
        graphics.fillRect(9, 20, 10, 2);
        // Server-Lüftungsschlitze
        graphics.fillStyle(0x38bdf8, 1);
        graphics.fillRect(8, 34, 20, 2);
        graphics.fillRect(8, 39, 20, 2);
        graphics.generateTexture("terminal", 36, 50);

        // --- 7. CYBER-PLATTFORM (100x20 px) ---
        graphics.clear();
        graphics.fillStyle(0x1e2030, 1);
        graphics.fillRect(0, 0, 100, 20);
        // Leuchtende Oberkante
        graphics.fillStyle(0x89b4fa, 1);
        graphics.fillRect(0, 0, 100, 3);
        // Leiterbahn-Details im Inneren
        graphics.fillStyle(0x313244, 1);
        graphics.fillRect(8, 7, 28, 3);
        graphics.fillRect(46, 12, 42, 3);
        graphics.fillStyle(0x94e2d5, 0.8);
        graphics.fillCircle(38, 8.5, 2);
        graphics.fillCircle(44, 13.5, 2);
        graphics.lineStyle(1.5, 0x45475a, 1);
        graphics.strokeRect(0, 0, 100, 20);
        graphics.generateTexture("platform", 100, 20);

        graphics.destroy();
        this.scene.start("MainMenuScene");
    }
}
