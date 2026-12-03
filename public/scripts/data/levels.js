export const LEVELS = [
    {
        name: "Semester 1: Vorkurs & Erste Vorlesung (Leicht)",
        platforms: [
            { x: 400, y: 435, w: 800, h: 30, label: "public static void main(String[] args) {" },
            { x: 220, y: 340, w: 200, h: 20, label: "int semester = 1;" },
            { x: 580, y: 260, w: 220, h: 20, label: 'System.out.println("Hello DHBW");' }
        ],
        movingPlatforms: [],
        bugs: [
            { x: 580, y: 235, minX: 480, maxX: 720, speed: 50, label: "SyntaxWarn" }
        ],
        coffees: [
            { x: 220, y: 300 },
            { x: 600, y: 220 }
        ],
        powerUps: [
            { x: 400, y: 400, type: "shield", label: "Start-Schild" }
        ],
        goal: { x: 730, y: 210 },
        quizPool: [
            {
                code: 'for (int i = 0; i < 5; i--) {\n  System.out.println("DHBW");\n}',
                question: "Warum führt diese Schleife zum Absturz?",
                options: [
                    { text: "Endlosschleife: i-- zählt ins Negative statt hoch (i++)", correct: true },
                    { text: "System.out.println benötigt ein Komma", correct: false },
                    { text: "Die Variable i darf nicht bei 0 starten", correct: false }
                ]
            },
            {
                code: "int x = 5;\nint y = 2;\ndouble z = x / y;",
                question: "Welchen Wert hat z in Java bei Integer-Division?",
                options: [
                    { text: "2.0 (Nachkommastellen werden bei int abgeschnitten)", correct: true },
                    { text: "2.5", correct: false },
                    { text: "Kompilierfehler", correct: false }
                ]
            }
        ]
    },
    {
        name: "Semester 2: Objektorientierte Programmierung",
        platforms: [
            { x: 400, y: 435, w: 800, h: 30, label: "class Student extends Person {" },
            { x: 180, y: 340, w: 180, h: 20, label: "private String matrikel;" },
            { x: 520, y: 260, w: 200, h: 20, label: "public void lerneJava(); }" }
        ],
        movingPlatforms: [
            { x: 360, y: 300, w: 120, h: 18, minX: 250, maxX: 470, speed: 60, axis: "x", label: "Polymorphie<->" }
        ],
        bugs: [
            { x: 200, y: 405, minX: 100, maxX: 350, speed: 65, label: "NullPtr" }
        ],
        coffees: [
            { x: 180, y: 300 },
            { x: 520, y: 220 }
        ],
        powerUps: [
            { x: 360, y: 260, type: "speed", label: "Espresso" }
        ],
        goal: { x: 700, y: 230 },
        quizPool: [
            {
                code: "String text = null;\nSystem.out.println(text.length());",
                question: "Was passiert bei der Ausführung dieses Codes?",
                options: [
                    { text: "NullPointerException, da text den Wert null hat", correct: true },
                    { text: "Das Programm gibt 0 aus", correct: false },
                    { text: "Der Compiler verweigert direkt das Kompilieren", correct: false }
                ]
            },
            {
                code: "public class Auto { }\nAuto a = new Auto();",
                question: "Was stellt 'a' in diesem Kontext dar?",
                options: [
                    { text: "Eine Instanz (Objekt) der Klasse Auto", correct: true },
                    { text: "Eine statische Methode", correct: false },
                    { text: "Ein Interface", correct: false }
                ]
            }
        ]
    },
    {
        name: "Semester 3: Algorithmen & Datenstrukturen",
        platforms: [
            { x: 130, y: 435, w: 260, h: 30, label: "// Big-O Notation" },
            { x: 670, y: 435, w: 260, h: 30, label: "O(n log n)" },
            { x: 400, y: 330, w: 180, h: 20, label: "BinaryTree.insert();" },
            { x: 400, y: 220, w: 200, h: 20, label: "return sortedArray;" }
        ],
        movingPlatforms: [
            { x: 230, y: 380, w: 110, h: 18, minX: 150, maxX: 320, speed: 75, axis: "x", label: "QuickSort<->" }
        ],
        bugs: [
            { x: 400, y: 295, minX: 310, maxX: 490, speed: 70, label: "O(n!)" }
        ],
        coffees: [
            { x: 130, y: 395 },
            { x: 400, y: 180 },
            { x: 670, y: 395 }
        ],
        powerUps: [
            { x: 400, y: 390, type: "life", label: "+1 ECTS" }
        ],
        goal: { x: 740, y: 395 },
        quizPool: [
            {
                code: "// Binäre Suche auf sortiertem Array",
                question: "Welche Zeitkomplexität hat die binäre Suche im Worst-Case?",
                options: [
                    { text: "O(log n)", correct: true },
                    { text: "O(n²)", correct: false },
                    { text: "O(1)", correct: false }
                ]
            },
            {
                code: "Stack<Integer> s = new Stack<>();\ns.push(1); s.push(2);\ns.pop();",
                question: "Welches Prinzip nutzt ein Stack?",
                options: [
                    { text: "LIFO (Last In, First Out)", correct: true },
                    { text: "FIFO (First In, First Out)", correct: false },
                    { text: "Random Access", correct: false }
                ]
            }
        ]
    },
    {
        name: "Semester 4: Datenbanken & SQL",
        platforms: [
            { x: 400, y: 435, w: 800, h: 30, label: "CREATE DATABASE dhbw;" },
            { x: 220, y: 340, w: 180, h: 20, label: "SELECT * FROM studenten;" },
            { x: 580, y: 250, w: 200, h: 20, label: "WHERE note <= 4.0;" }
        ],
        movingPlatforms: [
            { x: 400, y: 300, w: 130, h: 18, minX: 280, maxX: 520, speed: 70, axis: "x", label: "JoinTable<->" }
        ],
        bugs: [
            { x: 220, y: 405, minX: 130, maxX: 310, speed: 80, label: "SQL_Inject" }
        ],
        coffees: [
            { x: 220, y: 300 },
            { x: 580, y: 210 }
        ],
        powerUps: [
            { x: 580, y: 290, type: "shield", label: "Transaktions-Schild" }
        ],
        goal: { x: 720, y: 395 },
        quizPool: [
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
                code: "INSERT INTO tabelle VALUES (1, 'Test');",
                question: "Zu welcher SQL-Kategorie gehört INSERT?",
                options: [
                    { text: "DML (Data Manipulation Language)", correct: true },
                    { text: "DDL (Data Definition Language)", correct: false },
                    { text: "DCL (Data Control Language)", correct: false }
                ]
            }
        ]
    },
    {
        name: "Semester 5: Rechnernetze & Betriebssysteme",
        platforms: [
            { x: 120, y: 435, w: 220, h: 30, label: "127.0.0.1:8080" },
            { x: 680, y: 435, w: 240, h: 30, label: "SYN -> SYN-ACK -> ACK" },
            { x: 400, y: 310, w: 180, h: 20, label: "pthread_mutex_lock();" },
            { x: 400, y: 190, w: 180, h: 20, label: "HTTP 200 OK" }
        ],
        movingPlatforms: [
            { x: 400, y: 250, w: 120, h: 18, minY: 190, maxY: 330, speed: 65, axis: "y", label: "Scheduler^v" }
        ],
        bugs: [
            { x: 400, y: 280, minX: 320, maxX: 480, speed: 85, label: "RaceCond" }
        ],
        coffees: [
            { x: 120, y: 395 },
            { x: 400, y: 150 },
            { x: 680, y: 395 }
        ],
        powerUps: [
            { x: 400, y: 350, type: "speed", label: "Turbo-Paket" }
        ],
        goal: { x: 720, y: 395 },
        quizPool: [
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
                code: "// OSI-Schichtenmodell",
                question: "Auf welcher OSI-Schicht arbeitet das IP-Protokoll (Routing)?",
                options: [
                    { text: "Schicht 3 (Vermittlungsschicht / Network Layer)", correct: true },
                    { text: "Schicht 1 (Bitübertragungsschicht)", correct: false },
                    { text: "Schicht 7 (Anwendungsschicht)", correct: false }
                ]
            }
        ]
    },
    {
        name: "Semester 6: Software Engineering & Web",
        platforms: [
            { x: 400, y: 435, w: 800, h: 30, label: "docker-compose up -d" },
            { x: 220, y: 340, w: 180, h: 20, label: "npm run build" },
            { x: 580, y: 250, w: 200, h: 20, label: "GET /api/v1/dhbw" }
        ],
        movingPlatforms: [
            { x: 400, y: 300, w: 130, h: 18, minX: 250, maxX: 550, speed: 80, axis: "x", label: "CI/CD_Pipeline" }
        ],
        bugs: [
            { x: 580, y: 225, minX: 480, maxX: 700, speed: 90, label: "CORS_Err" }
        ],
        coffees: [
            { x: 220, y: 300 },
            { x: 580, y: 210 }
        ],
        powerUps: [
            { x: 400, y: 260, type: "shield", label: "Clean-Code-Schild" }
        ],
        goal: { x: 720, y: 210 },
        quizPool: [
            {
                code: "const res = await fetch('/api/data');",
                question: "Welcher HTTP-Statuscode steht für 'Unauthorized'?",
                options: [
                    { text: "401 Unauthorized", correct: true },
                    { text: "201 Created", correct: false },
                    { text: "404 Not Found", correct: false }
                ]
            },
            {
                code: "// Singleton Design Pattern",
                question: "Was stellt das Singleton-Pattern sicher?",
                options: [
                    { text: "Dass eine Klasse genau eine Instanz besitzt", correct: true },
                    { text: "Dass Daten automatisch in SQL gespeichert werden", correct: false },
                    { text: "Dass Threads niemals blockieren", correct: false }
                ]
            }
        ]
    },
    {
        name: "Semester 7: Praxisphase & Projektarbeit",
        platforms: [
            { x: 140, y: 435, w: 220, h: 30, label: "git checkout -b feature" },
            { x: 660, y: 435, w: 220, h: 30, label: "git merge main" },
            { x: 400, y: 320, w: 180, h: 20, label: "git push origin feature" }
        ],
        movingPlatforms: [
            { x: 400, y: 370, w: 120, h: 18, minX: 260, maxX: 540, speed: 85, axis: "x", label: "MergeConflict<->" }
        ],
        bugs: [
            { x: 400, y: 295, minX: 310, maxX: 490, speed: 95, label: "MergeErr" }
        ],
        coffees: [
            { x: 140, y: 395 },
            { x: 400, y: 280 },
            { x: 660, y: 395 }
        ],
        powerUps: [
            { x: 400, y: 240, type: "life", label: "+1 ECTS" }
        ],
        goal: { x: 720, y: 395 },
        quizPool: [
            {
                code: "git commit -m \"fix\"\n# vergessen: git add .",
                question: "Warum wurden die Änderungen nicht ins Repository übernommen?",
                options: [
                    { text: "Die Dateien wurden nicht mit git add zum Staging hinzugefügt", correct: true },
                    { text: "Man muss immer git push zuerst schreiben", correct: false },
                    { text: "Commit-Nachrichten dürfen keine Anführungszeichen enthalten", correct: false }
                ]
            },
            {
                code: "git pull origin main",
                question: "Was bewirkt dieser Befehl?",
                options: [
                    { text: "Er holt Änderungen vom Remote-Server und merged sie in den lokalen Branch", correct: true },
                    { text: "Er löscht das lokale Repository", correct: false },
                    { text: "Er erstellt einen neuen Branch", correct: false }
                ]
            }
        ]
    },
    {
        name: "Semester 8: Bachelor-Kolloquium (BOSSFIGHT)",
        platforms: [
            { x: 400, y: 435, w: 800, h: 30, label: "public final class BachelorThesis {" },
            { x: 160, y: 320, w: 160, h: 20, label: "assertTrue(passed);" },
            { x: 640, y: 320, w: 160, h: 20, label: "try { defend(); }" }
        ],
        movingPlatforms: [],
        bugs: [
            { x: 160, y: 295, minX: 100, maxX: 220, speed: 85, label: "Plagiat?" },
            { x: 640, y: 295, minX: 580, maxX: 700, speed: 85, label: "LaTeX_Err" }
        ],
        coffees: [
            { x: 160, y: 280 },
            { x: 640, y: 280 },
            { x: 400, y: 400 }
        ],
        powerUps: [
            { x: 400, y: 360, type: "shield", label: "Kolloquiums-Schild" }
        ],
        boss: {
            x: 400,
            y: 385,
            minX: 200,
            maxX: 600,
            speed: 110,
            hp: 3,
            name: "LEGACY_MONOLITH_BOSS"
        },
        goal: { x: 740, y: 395 },
        quizPool: [
            {
                code: "// Finale Verteidigung der Bachelorarbeit",
                question: "Welche Eigenschaft gehört NICHT zu den ACID-Prinzipien?",
                options: [
                    { text: "Asynchronität (richtig wäre: Atomicity, Consistency, Isolation, Durability)", correct: true },
                    { text: "Atomicity (Atomarität)", correct: false },
                    { text: "Durability (Dauerhaftigkeit)", correct: false }
                ]
            },
            {
                code: "// Künstliche Intelligenz & Machine Learning",
                question: "Wie nennt man es, wenn ein ML-Modell Trainingsdaten auswendig lernt?",
                options: [
                    { text: "Overfitting (Überanpassung)", correct: true },
                    { text: "Underfitting", correct: false },
                    { text: "Backpropagation", correct: false }
                ]
            }
        ]
    }
];
