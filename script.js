const quizData = [
    {
        question: "What does HTML stand for?",
        options: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"],
        correct: "HyperText Markup Language"
    },
    {
        question: "What does CSS stand for?",
        options: ["Computer Style Sheets", "Creative Style Sheets", "Cascading Style Sheets", "Colorful Style Sheets"],
        correct: "Cascading Style Sheets"
    },
    {
        question: "What is JavaScript primarily used for?",
        options: ["Styling web pages", "Creating web page structure", "Adding interactivity to web pages", "Hosting websites"],
        correct: "Adding interactivity to web pages"
    },
    {
        question: "Which HTML tag is used to create a paragraph?",
        options: ["<p>", "<div>", "<span>", "<h1>"],
        correct: "<p>"
    },
    {
        question: "How do you add a comment in CSS?",
        options: ["// comment", "/* comment */", "<!-- comment -->", "# comment"],
        correct: "/* comment */"
    }
];

let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;
let timerInterval;
let timeLeft = 10;

const questionEl = document.getElementById('question');
const optionsEl = document.getElementById('options');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');
const resultEl = document.getElementById('result');
const scoreEl = document.getElementById('score');
const gradeEl = document.getElementById('grade');
const restartBtn = document.getElementById('restart-btn');
const timerEl = document.getElementById('timer');

function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    questionEl.textContent = currentQuestion.question;
    optionsEl.innerHTML = '';
    selectedAnswer = null;
    nextBtn.disabled = true;
    timeLeft = 10;
    timerEl.textContent = `Time left: ${timeLeft}s`;
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        timerEl.textContent = `Time left: ${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            if (currentQuestionIndex === quizData.length - 1) {
                submitQuiz();
            } else {
                nextQuestion();
            }
        }
    }, 1000);

    currentQuestion.options.forEach(option => {
        const optionEl = document.createElement('button');
        optionEl.classList.add('option');
        optionEl.textContent = option;
        optionEl.addEventListener('click', () => selectOption(optionEl, option));
        optionsEl.appendChild(optionEl);
    });

    if (currentQuestionIndex === quizData.length - 1) {
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'inline-block';
    } else {
        nextBtn.style.display = 'inline-block';
        submitBtn.style.display = 'none';
    }
}

function selectOption(optionEl, option) {
    document.querySelectorAll('.option').forEach(el => el.classList.remove('selected'));
    optionEl.classList.add('selected');
    selectedAnswer = option;
    nextBtn.disabled = false;
}

function nextQuestion() {
    clearInterval(timerInterval);
    const correctAnswer = quizData[currentQuestionIndex].correct;
    document.querySelectorAll('.option').forEach(el => {
        if (el.textContent === correctAnswer) {
            el.classList.add('correct');
        } else if (el.textContent === selectedAnswer) {
            el.classList.add('incorrect');
        }
    });
    if (selectedAnswer === correctAnswer) {
        score++;
    }
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < quizData.length) {
            loadQuestion();
        } else {
            showResult();
        }
    }, 1000);
}

function submitQuiz() {
    clearInterval(timerInterval);
    const correctAnswer = quizData[currentQuestionIndex].correct;
    document.querySelectorAll('.option').forEach(el => {
        if (el.textContent === correctAnswer) {
            el.classList.add('correct');
        } else if (el.textContent === selectedAnswer) {
            el.classList.add('incorrect');
        }
    });
    if (selectedAnswer === correctAnswer) {
        score++;
    }
    setTimeout(() => {
        showResult();
    }, 1000);
}

function showResult() {
    document.getElementById('question-container').style.display = 'none';
    document.getElementById('controls').style.display = 'none';
    resultEl.style.display = 'block';
    const percentage = (score / quizData.length) * 100;
    scoreEl.textContent = `${score} / ${quizData.length} (${percentage.toFixed(1)}%)`;
    let grade;
    if (percentage >= 90) grade = 'A';
    else if (percentage >= 80) grade = 'B';
    else if (percentage >= 70) grade = 'C';
    else if (percentage >= 60) grade = 'D';
    else grade = 'F';
    gradeEl.textContent = grade;
}

function restartQuiz() {
    clearInterval(timerInterval);
    currentQuestionIndex = 0;
    score = 0;
    selectedAnswer = null;
    resultEl.style.display = 'none';
    document.getElementById('question-container').style.display = 'block';
    document.getElementById('controls').style.display = 'block';
    loadQuestion();
}

nextBtn.addEventListener('click', nextQuestion);
submitBtn.addEventListener('click', submitQuiz);
restartBtn.addEventListener('click', restartQuiz);

loadQuestion();