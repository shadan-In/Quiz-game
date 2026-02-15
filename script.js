const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answerContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
    {
        question: "What is the capital of France?",
        answers: [
            { text: "London", correct: false },
            { text: "Berlin", correct: false },
            { text: "Paris", correct: true },
            { text: "Madrid", correct: false },
        ],
    },
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            { text: "Earth", correct: false },
            { text: "Mars", correct: true },
            { text: "Jupiter", correct: false },
            { text: "Venus", correct: false },
        ],
    },
    {
        question: "Who wrote 'Romeo and Juliet'?",
        answers: [
            { text: "William Wordsworth", correct: false },
            { text: "William Shakespeare", correct: true },
            { text: "Charles Dickens", correct: false },
            { text: "Jane Austen", correct: false },
        ],
    },
    {
        question: "What is the largest ocean on Earth?",
        answers: [
            { text: "Indian Ocean", correct: false },
            { text: "Atlantic Ocean", correct: false },
            { text: "Pacific Ocean", correct: true },
            { text: "Arctic Ocean", correct: false },
        ],
    },
    {
        question: "Which language is used for web apps?",
        answers: [
            { text: "Python", correct: false },
            { text: "Java", correct: false },
            { text: "JavaScript", correct: true },
            { text: "C++", correct: false },
        ],
    },
    {
        question: "What is the square root of 64?",
        answers: [
            { text: "6", correct: false },
            { text: "7", correct: false },
            { text: "8", correct: true },
            { text: "9", correct: false },
        ],
    },
    {
        question: "Which country is home to the Great Wall?",
        answers: [
            { text: "India", correct: false },
            { text: "China", correct: true },
            { text: "Japan", correct: false },
            { text: "South Korea", correct: false },
        ],
    },
    {
        question: "What does HTML stand for?",
        answers: [
            { text: "Hyper Trainer Marking Language", correct: false },
            { text: "Hyper Text Markup Language", correct: true },
            { text: "High Text Marketing Language", correct: false },
            { text: "Hyper Tool Multi Language", correct: false },
        ],
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        answers: [
            { text: "Oxygen", correct: false },
            { text: "Nitrogen", correct: false },
            { text: "Carbon Dioxide", correct: true },
            { text: "Hydrogen", correct: false },
        ],
    },
    {
        question: "Who is known as the Father of Computers?",
        answers: [
            { text: "Alan Turing", correct: false },
            { text: "Charles Babbage", correct: true },
            { text: "Bill Gates", correct: false },
            { text: "Steve Jobs", correct: false },
        ],
    },
];

let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

// FIX #5: Add null checks (optional but recommended)
if (totalQuestionSpan) totalQuestionSpan.textContent = quizQuestions.length;
if (maxScoreSpan) maxScoreSpan.textContent = quizQuestions.length;

if (startButton) startButton.addEventListener("click", startQuiz);
if (restartButton) restartButton.addEventListener("click", restartQuiz);

function startQuiz(){
    // FIX #3: Reset the actual score variable
    currentQuestionIndex = 0;
    score = 0;                    // ← FIXED: Reset the variable
    scoreSpan.textContent = 0;    // Update display

    startScreen.classList.remove("active");
    quizScreen.classList.add("active");

    showQuestion();
}

function showQuestion(){
    answersDisabled = false;

    const currentQuestion = quizQuestions[currentQuestionIndex];

    currentQuestionSpan.textContent = currentQuestionIndex + 1;

    const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
    progressBar.style.width = progressPercent + "%";

    questionText.textContent = currentQuestion.question;

    answerContainer.innerHTML = "";

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.textContent = answer.text;
        button.classList.add("answer-btn");
         
        button.dataset.correct = answer.correct;  // This is correct for data attribute

        button.addEventListener("click", selectAnswer);

        answerContainer.appendChild(button);
    });
}

function selectAnswer(event) {
   if(answersDisabled) return;

   answersDisabled = true;

    const selectedButton = event.target;
    const isCorrect = selectedButton.dataset.correct === "true";

    // FIX #1: Change dataset.add to classList.add
    Array.from(answerContainer.children).forEach((button) => {
        if (button.dataset.correct === "true"){
            button.classList.add("correct");  // ← FIXED: using classList.add
        } else {
            button.classList.add("incorrect");
        }
    });

    if(isCorrect){
        score++;
        scoreSpan.textContent = score;
    }

    setTimeout(() => {
        currentQuestionIndex++;

        if(currentQuestionIndex < quizQuestions.length){
            showQuestion();
        } else {
            showResults();
        }
    }, 1000);
}

function showResults() {
    quizScreen.classList.remove("active");
    resultScreen.classList.add("active");

    finalScoreSpan.textContent = score;

    const percentage = (score/quizQuestions.length) * 100;

    if (percentage === 100) {
        resultMessage.textContent = "Perfect! You're a genius!";
    } else if (percentage >= 80) {
        resultMessage.textContent = "Excellent work! You did great!";
    } else if (percentage >= 60) {
        resultMessage.textContent = "Good job! Keep improving!";
    } else if (percentage >= 40) {
        resultMessage.textContent = "Not bad! You can do better!";
    } else {
        resultMessage.textContent = "Keep practicing! Don't give up!";
    }
}

function restartQuiz(){
    resultScreen.classList.remove("active");
    startQuiz();
}