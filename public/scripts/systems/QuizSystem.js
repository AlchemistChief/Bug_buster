export class QuizSystem {
    constructor(quizData) {
        this.quizData = quizData;
    }

    checkAnswer(optionIndex) {
        const selected = this.quizData.options[optionIndex];
        if (!selected) return { correct: false, message: "Ungültige Auswahl." };

        if (selected.correct) {
            return {
                correct: true,
                message: "✔ Kompilierung erfolgreich! Firewall deaktiviert."
            };
        }

        return {
            correct: false,
            message: "✖ Syntax Error! Das stimmt noch nicht – versuch es nochmal."
        };
    }
}
