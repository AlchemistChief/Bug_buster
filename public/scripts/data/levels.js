export const LEVELS = [
    {
        name: "Semester 1: Grundlagen der Programmierung",
        platforms: [
            { x: 400, y: 435, w: 800, h: 30, label: "public static void main(String[] args) {" },
            { x: 240, y: 330, w: 180, h: 20, label: "int x = 10;" },
            { x: 510, y: 260, w: 200, h: 20, label: "while(studiumAktiv)" },
            { x: 700, y: 180, w: 150, h: 20, label: "return 0; }" }
        ],
        bugs: [
            { x: 220, y: 305, minX: 170, maxX: 310, speed: 70, label: "NullPtr" },
            { x: 450, y: 405, minX: 300, maxX: 700, speed: 110, label: "404" }
        ],
        coffees: [
            { x: 240, y: 295 },
            { x: 510, y: 225 },
            { x: 650, y: 395 }
        ],
        goal: { x: 730, y: 145 },
        quiz: {
            code: "for (int i = 0; i < 5; i--) {\n  System.out.println(\"DHBW\");\n}",
            question: "Warum führt diese Schleife zum Absturz?",
            options: [
                { text: "Endlosschleife: i-- zählt ins Negative statt hoch (i++)", correct: true },
                { text: "System.out.println benötigt ein Komma", correct: false },
                { text: "Die Variable i darf nicht bei 0 starten", correct: false }
            ]
        }
    },
    {
        name: "Semester 3: Datenbanken & Praxisphase",
        platforms: [
            { x: 130, y: 435, w: 260, h: 30, label: "// Praxisphase Start" },
            { x: 380, y: 360, w: 160, h: 20, label: "git push --force" },
            { x: 600, y: 290, w: 170, h: 20, label: "SELECT * FROM klausuren" },
            { x: 360, y: 210, w: 190, h: 20, label: "if (kaffee == 0) sleep();" },
            { x: 640, y: 140, w: 210, h: 20, label: "// Bachelorarbeit.pdf" }
        ],
        bugs: [
            { x: 360, y: 335, minX: 315, maxX: 445, speed: 95, label: "MergeErr" },
            { x: 350, y: 185, minX: 280, maxX: 440, speed: 105, label: "Infinite" }
        ],
        coffees: [
            { x: 380, y: 325 },
            { x: 600, y: 255 },
            { x: 360, y: 175 }
        ],
        goal: { x: 710, y: 105 },
        quiz: {
            code: "String uni = \"DHBW\";\nif (uni = \"DHBW\") {\n  return true;\n}",
            question: "Welcher Syntaxfehler steckt in der if-Bedingung?",
            options: [
                { text: "Zuweisung (=) statt Vergleich (.equals() / ==) verwendet", correct: true },
                { text: "Strings müssen in einfachen Anführungszeichen stehen", correct: false },
                { text: "return true ist in Methoden nicht erlaubt", correct: false }
            ]
        }
    }
];
