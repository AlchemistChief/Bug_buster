export const LEVELS = [
    {
        name: "Semester 1: Grundlagen der Programmierung",
        platforms: [
            { x: 400, y: 435, w: 800, h: 30, label: "public static void main(String[] args) {" },
            { x: 240, y: 330, w: 180, h: 20, label: "int x = 10;" },
            { x: 510, y: 260, w: 200, h: 20, label: "while(studiumAktiv)" },
            { x: 700, y: 180, w: 150, h: 20, label: "return 0; }" }
        ],
        movingPlatforms: [],
        bugs: [
            { x: 220, y: 305, minX: 170, maxX: 310, speed: 70, label: "NullPtr" },
            { x: 450, y: 405, minX: 300, maxX: 700, speed: 110, label: "404" }
        ],
        coffees: [
            { x: 240, y: 295 },
            { x: 510, y: 225 },
            { x: 650, y: 395 }
        ],
        powerUps: [
            { x: 510, y: 395, type: "speed", label: "Espresso-Boost" }
        ],
        goal: { x: 730, y: 145 },
        quizPool: [
            {
                code: "for (int i = 0; i < 5; i--) {\n  System.out.println(\"DHBW\");\n}",
                question: "Warum führt diese Schleife zum Absturz?",
                options: [
                    { text: "Endlosschleife: i-- zählt ins Negative statt hoch (i++)", correct: true },
                    { text: "System.out.println benötigt ein Komma", correct: false },
                    { text: "Die Variable i darf nicht bei 0 starten", correct: false }
                ]
            },
            {
                code: "int[] zahlen = new int[3];\nzahlen[3] = 42;",
                question: "Welche Exception wird hier geworfen?",
                options: [
                    { text: "ArrayIndexOutOfBoundsException (Index 3 existiert bei Größe 3 nicht)", correct: true },
                    { text: "NullPointerException", correct: false },
                    { text: "ArithmeticException", correct: false }
                ]
            },
            {
                code: "String text = null;\nSystem.out.println(text.length());",
                question: "Was passiert bei der Ausführung dieses Codes?",
                options: [
                    { text: "NullPointerException, da text den Wert null hat", correct: true },
                    { text: "Das Programm gibt 0 aus", correct: false },
                    { text: "Der Compiler verweigert direkt das Kompilieren", correct: false }
                ]
            }
        ]
    },
    {
        name: "Semester 2: Algorithmen & Datenstrukturen",
        platforms: [
            { x: 110, y: 435, w: 220, h: 30, label: "// Big-O Notation" },
            { x: 680, y: 435, w: 240, h: 30, label: "O(n log n)" },
            { x: 230, y: 280, w: 170, h: 20, label: "BinaryTree.insert()" },
            { x: 670, y: 190, w: 190, h: 20, label: "return sortedArray;" }
        ],
        movingPlatforms: [
            { x: 420, y: 360, w: 130, h: 18, minX: 310, maxX: 530, speed: 85, axis: "x", label: "QuickSort<->" },
            { x: 470, y: 240, w: 130, h: 18, minY: 190, maxY: 310, speed: 65, axis: "y", label: "Stack.push()" }
        ],
        bugs: [
            { x: 220, y: 255, minX: 165, maxX: 295, speed: 80, label: "O(n!)" },
            { x: 660, y: 405, minX: 580, maxX: 770, speed: 115, label: "SegFault" }
        ],
        coffees: [
            { x: 230, y: 245 },
            { x: 420, y: 320 },
            { x: 680, y: 395 }
        ],
        powerUps: [
            { x: 470, y: 155, type: "shield", label: "Try-Catch-Schild" }
        ],
        goal: { x: 720, y: 155 },
        quizPool: [
            {
                code: "// Binäre Suche auf sortiertem Array der Länge n",
                question: "Welche Zeitkomplexität hat die binäre Suche im Worst-Case?",
                options: [
                    { text: "O(log n)", correct: true },
                    { text: "O(n²)", correct: false },
                    { text: "O(1)", correct: false }
                ]
            },
            {
                code: "Stack<Integer> s = new Stack<>();\ns.push(1); s.push(2);\nSystem.out.println(s.pop());",
                question: "Welcher Wert wird nach dem LIFO-Prinzip ausgegeben?",
                options: [
                    { text: "2 (Last In, First Out)", correct: true },
                    { text: "1 (First In, First Out)", correct: false },
                    { text: "null", correct: false }
                ]
            },
            {
                code: "int f(int n) { return f(n - 1); }",
                question: "Was fehlt dieser rekursiven Funktion zwingend?",
                options: [
                    { text: "Eine Abbruchbedingung (Basisfall) gegen StackOverflowError", correct: true },
                    { text: "Eine while-Schleife", correct: false },
                    { text: "Ein zweiter Parameter", correct: false }
                ]
            }
        ]
    },
    {
        name: "Semester 3: Datenbanken & Praxisphase",
        platforms: [
            { x: 130, y: 435, w: 260, h: 30, label: "// Praxisphase Start" },
            { x: 380, y: 360, w: 160, h: 20, label: "git push --force" },
            { x: 600, y: 290, w: 170, h: 20, label: "SELECT * FROM klausuren" },
            { x: 360, y: 210, w: 190, h: 20, label: "if (kaffee == 0) sleep();" },
            { x: 640, y: 140, w: 210, h: 20, label: "// Praxisbericht.pdf" }
        ],
        movingPlatforms: [],
        bugs: [
            { x: 360, y: 335, minX: 315, maxX: 445, speed: 95, label: "MergeErr" },
            { x: 350, y: 185, minX: 280, maxX: 440, speed: 105, label: "Deadlock" }
        ],
        coffees: [
            { x: 380, y: 325 },
            { x: 600, y: 255 },
            { x: 360, y: 175 }
        ],
        powerUps: [
            { x: 600, y: 215, type: "life", label: "+1 ECTS-Leben" }
        ],
        goal: { x: 710, y: 105 },
        quizPool: [
            {
                code: "String uni = \"DHBW\";\nif (uni = \"DHBW\") {\n  return true;\n}",
                question: "Welcher Syntaxfehler steckt in der if-Bedingung?",
                options: [
                    { text: "Zuweisung (=) statt Vergleich (.equals() / ==) verwendet", correct: true },
                    { text: "Strings müssen in einfachen Anführungszeichen stehen", correct: false },
                    { text: "return true ist in Methoden nicht erlaubt", correct: false }
                ]
            },
            {
                code: "SELECT name FROM studenten WHERE note < 4.0;",
                question: "Was bewirkt dieser SQL-Befehl?",
                options: [
                    { text: "Er selektiert alle Namen von Studierenden, die bestanden haben", correct: true },
                    { text: "Er löscht alle nicht bestandenen Klausuren", correct: false },
                    { text: "Er gibt alle Studierenden mit der Note 4.0 aus", correct: false }
                ]
            },
            {
                code: "git commit -m \"fix\"\n# vergessen: git add .",
                question: "Warum wurden die Änderungen nicht ins Repository übernommen?",
                options: [
                    { text: "Die Dateien wurden nicht mit git add zum Staging hinzugefügt", correct: true },
                    { text: "Man muss immer git push zuerst schreiben", correct: false },
                    { text: "Commit-Nachrichten dürfen keine Anführungszeichen enthalten", correct: false }
                ]
            }
        ]
    },
    {
        name: "Semester 4: Rechnernetze & Betriebssysteme",
        platforms: [
            { x: 100, y: 435, w: 200, h: 30, label: "127.0.0.1:8080" },
            { x: 700, y: 435, w: 200, h: 30, label: "SYN -> SYN-ACK -> ACK" },
            { x: 400, y: 310, w: 180, h: 20, label: "pthread_mutex_lock()" },
            { x: 150, y: 210, w: 170, h: 20, label: "chmod 755 script.sh" },
            { x: 670, y: 160, w: 200, h: 20, label: "HTTP 200 OK" }
        ],
        movingPlatforms: [
            { x: 260, y: 375, w: 110, h: 18, minX: 210, maxX: 330, speed: 80, axis: "x", label: "TCP_Stream" },
            { x: 540, y: 240, w: 110, h: 18, minY: 180, maxY: 310, speed: 75, axis: "y", label: "Scheduler" }
        ],
        bugs: [
            { x: 390, y: 285, minX: 330, maxX: 470, speed: 100, label: "RaceCond" },
            { x: 690, y: 405, minX: 620, maxX: 770, speed: 120, label: "502_BadGW" }
        ],
        coffees: [
            { x: 400, y: 275 },
            { x: 150, y: 175 },
            { x: 700, y: 395 }
        ],
        powerUps: [
            { x: 150, y: 135, type: "shield", label: "Firewall-Schild" }
        ],
        goal: { x: 730, y: 125 },
        quizPool: [
            {
                code: "// OSI-Schichtenmodell: Schicht 3 vs. Schicht 4",
                question: "Auf welcher OSI-Schicht arbeitet das IP-Protokoll (Routing)?",
                options: [
                    { text: "Schicht 3 (Vermittlungsschicht / Network Layer)", correct: true },
                    { text: "Schicht 1 (Bitübertragungsschicht / Physical Layer)", correct: false },
                    { text: "Schicht 7 (Anwendungsschicht / Application Layer)", correct: false }
                ]
            },
            {
                code: "Thread A wartet auf Ressource 2, Thread B auf Ressource 1.",
                question: "Wie nennt man diese klassische Blockade-Situation?",
                options: [
                    { text: "Deadlock (Verklemmung)", correct: true },
                    { text: "Garbage Collection", correct: false },
                    { text: "Buffer Overflow", correct: false }
                ]
            },
            {
                code: "ssh user@dhbw-server -p 22",
                question: "Welcher Standard-Port wird für unverschlüsseltes HTTP verwendet?",
                options: [
                    { text: "Port 80 (und Port 443 für HTTPS)", correct: true },
                    { text: "Port 21", correct: false },
                    { text: "Port 3306", correct: false }
                ]
            }
        ]
    },
    {
        name: "Semester 5: Software Engineering & Web",
        platforms: [
            { x: 130, y: 435, w: 260, h: 30, label: "docker-compose up -d" },
            { x: 430, y: 370, w: 170, h: 20, label: "npm run build" },
            { x: 670, y: 300, w: 180, h: 20, label: "GET /api/v1/students" },
            { x: 410, y: 220, w: 180, h: 20, label: "SOLID & Clean Code" },
            { x: 140, y: 150, w: 210, h: 20, label: "// Studienarbeit_Final" }
        ],
        movingPlatforms: [
            { x: 270, y: 185, w: 110, h: 18, minX: 250, maxX: 330, speed: 70, axis: "x", label: "CI/CD_Pipe" }
        ],
        bugs: [
            { x: 420, y: 345, minX: 360, maxX: 500, speed: 110, label: "CORS_Err" },
            { x: 400, y: 195, minX: 340, maxX: 480, speed: 115, label: "TechDebt" }
        ],
        coffees: [
            { x: 430, y: 335 },
            { x: 670, y: 265 },
            { x: 410, y: 185 }
        ],
        powerUps: [
            { x: 670, y: 220, type: "speed", label: "Caffeine-Overdrive" }
        ],
        goal: { x: 80, y: 115 },
        quizPool: [
            {
                code: "// Entwurfsmuster (Design Patterns)",
                question: "Welches Pattern stellt sicher, dass von einer Klasse nur eine Instanz existiert?",
                options: [
                    { text: "Singleton-Pattern", correct: true },
                    { text: "Observer-Pattern", correct: false },
                    { text: "Factory-Pattern", correct: false }
                ]
            },
            {
                code: "const res = await fetch('/api/data');",
                question: "Welcher HTTP-Statuscode steht für 'Unauthorized' (fehlende Authentifizierung)?",
                options: [
                    { text: "401 Unauthorized", correct: true },
                    { text: "201 Created", correct: false },
                    { text: "404 Not Found", correct: false }
                ]
            },
            {
                code: "// Agile Softwareentwicklung (Scrum)",
                question: "Wer ist im Scrum-Team für die Priorisierung des Product Backlogs verantwortlich?",
                options: [
                    { text: "Der Product Owner", correct: true },
                    { text: "Der Scrum Master", correct: false },
                    { text: "Der Datenbank-Administrator", correct: false }
                ]
            }
        ]
    },
    {
        name: "Semester 6: Bachelor-Kolloquium (BOSSFIGHT)",
        platforms: [
            { x: 400, y: 435, w: 800, h: 30, label: "public final class BachelorThesis extends Studium {" },
            { x: 160, y: 320, w: 160, h: 20, label: "assertTrue(passed);" },
            { x: 640, y: 320, w: 160, h: 20, label: "try { defend(); }" },
            { x: 400, y: 220, w: 200, h: 20, label: "catch (Panic e) { breathe(); }" }
        ],
        movingPlatforms: [],
        bugs: [
            { x: 160, y: 295, minX: 100, maxX: 220, speed: 95, label: "Plagiat?" },
            { x: 640, y: 295, minX: 580, maxX: 700, speed: 95, label: "LaTeX_Err" }
        ],
        coffees: [
            { x: 160, y: 280 },
            { x: 640, y: 280 },
            { x: 400, y: 180 }
        ],
        powerUps: [
            { x: 400, y: 390, type: "shield", label: "Kolloquiums-Schild" }
        ],
        boss: {
            x: 560,
            y: 385,
            minX: 220,
            maxX: 680,
            speed: 135,
            hp: 3,
            name: "LEGACY_MONOLITH_BOSS"
        },
        goal: { x: 740, y: 395 },
        quizPool: [
            {
                code: "// Finale Verteidigung der Bachelorarbeit",
                question: "Welche Eigenschaft gehört NICHT zu den ACID-Prinzipien von Datenbanktransaktionen?",
                options: [
                    { text: "Asynchronität (richtig wäre: Atomicity, Consistency, Isolation, Durability)", correct: true },
                    { text: "Atomicity (Atomarität)", correct: false },
                    { text: "Durability (Dauerhaftigkeit)", correct: false }
                ]
            },
            {
                code: "// Künstliche Intelligenz & Machine Learning",
                question: "Wie nennt man es, wenn ein ML-Modell Trainingsdaten auswendig lernt und schlecht generalisiert?",
                options: [
                    { text: "Overfitting (Überanpassung)", correct: true },
                    { text: "Underfitting", correct: false },
                    { text: "Backpropagation", correct: false }
                ]
            },
            {
                code: "// Kryptographie & IT-Sicherheit",
                question: "Was kennzeichnet asymmetrische Verschlüsselung (z. B. RSA)?",
                options: [
                    { text: "Ein Schlüsselpaar aus Public Key (verschlüsseln) und Private Key (entschlüsseln)", correct: true },
                    { text: "Beide Seiten nutzen exakt dasselbe geheime Passwort", correct: false },
                    { text: "Die Daten werden nur komprimiert, nicht verschlüsselt", correct: false }
                ]
            }
        ]
    }
];
