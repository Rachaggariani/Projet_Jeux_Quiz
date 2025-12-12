// scriptGame.js

const questionElement = document.getElementById('question');
const choiceElements = document.querySelectorAll('.choice-text');
const scoreElement = document.getElementById('score');
const progressBarFull = document.getElementById('progressBarFull');

let currentQuestion = {};
let acceptingAnswers = true;
let score = 0;
let questionCounter = 0;
let availableQuestions = [];

let questions = [
    {
        question: "What is the capital of France?",
        choice1: "Berlin",
        choice2: "Madrid",
        choice3: "Paris",
        choice4: "Rome",
        answer: 3
    },
    {
        question: "Which planet is known as the Red Planet?",
        choice1: "Venus",
        choice2: "Mars",
        choice3: "Jupiter",
        choice4: "Saturn",
        answer: 2
    },
    {
        question: "What is the largest ocean on Earth?",
        choice1: "Atlantic Ocean",
        choice2: "Indian Ocean",
        choice3: "Arctic Ocean",
        choice4: "Pacific Ocean",
        answer: 4
    },
    {
        question: "Who wrote 'Hamlet'?",
        choice1: "William Shakespeare",
        choice2: "Charles Dickens",
        choice3: "Mark Twain",
        choice4: "J.K. Rowling",
        answer: 1
    },
    {
        question: "In which year did World War II end?",
        choice1: "1945",
        choice2: "1939",
        choice3: "1918",
        choice4: "1965",
        answer: 1
    },
    {
        question: "What is the chemical symbol for water?",
        choice1: "CO2",
        choice2: "O2",
        choice3: "H2O",
        choice4: "NaCl",
        answer: 3
    }
];

const SCORE_POINTS = 100;
const MAX_QUESTIONS = 6;

startGame = () => {
    questionCounter = 0;
    score = 0;
    availableQuestions = [...questions];
    getNewQuestion();
};

getNewQuestion = () => {
    if (availableQuestions.length === 0 || questionCounter >= MAX_QUESTIONS) {
        localStorage.setItem('mostRecentScore', score);
        return window.location.assign('end.html');
    }

    questionCounter++;
    progressBarFull.style.width = `${(questionCounter / MAX_QUESTIONS) * 100}%`;

    const questionIndex = Math.floor(Math.random() * availableQuestions.length);
    currentQuestion = availableQuestions[questionIndex];
    questionElement.innerText = currentQuestion.question;

    choiceElements.forEach(choice => {
        const number = choice.dataset.number;
        choice.innerText = currentQuestion['choice' + number];
    });

    availableQuestions.splice(questionIndex, 1);
    acceptingAnswers = true;
};

choiceElements.forEach(choice => {
    choice.addEventListener('click', e => {
        if (!acceptingAnswers) return;

        acceptingAnswers = false;
        const selectedChoice = e.target;
        const selectedAnswer = selectedChoice.dataset.number;

        const classToApply = selectedAnswer == currentQuestion.answer ? 'correct' : 'incorrect';

        if (classToApply === 'correct') {
            incrementScore(SCORE_POINTS);
        }

        selectedChoice.parentElement.classList.add(classToApply);

        setTimeout(() => {
            selectedChoice.parentElement.classList.remove(classToApply);
            getNewQuestion();
        }, 1000);
    });
});

incrementScore = num => {
    score += num;
    scoreElement.innerText = score;
};

startGame();