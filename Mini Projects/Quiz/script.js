const question = [
    {
        question: 'Which is largest animal',
        answer: [
            { text: 'Shark', correct: false },
            { text: 'Blue Whale', correct: true },
            { text: 'Elephant', correct: false },
            { text: 'Giraffe', correct: false }
        ]
    },
    {
        question: 'Which is the smallest country in the world',
        answer: [
            { text: 'Vatican City', correct: true },
            { text: 'Nepal', correct: false },
            { text: 'Bhutan', correct: false },
            { text: 'Sri Lanka', correct: false }
        ]
    },
    {
        question: 'Which is the largest desert in the world',
        answer: [
            { text: 'Kalahari', correct: false },
            { text: 'Gobi', correct: false },
            { text: 'Sahara', correct: false },
            { text: 'Antarctica', correct: true }
        ]
    }
];

const questionElement = document.getElementById('questions');
const answerButtons = document.getElementById('answer-buttons');
const nextButton = document.getElementById('next-btn');

let currquesindex = 0;
let score = 0;

function startQuiz() {
    currquesindex = 0;
    score = 0;
    nextButton.innerHTML = 'Next';
    showQuestion();
}

function showQuestion() {
    resetState();
    let currques = question[currquesindex];
    let questionNo = currquesindex + 1;
    questionElement.innerHTML = questionNo + '. ' + currques.question;
    
    currques.answer.forEach(answer => {
        const button = document.createElement('button');
        button.innerHTML = answer.text;
        button.classList.add('btn');
        answerButtons.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener('click', selectAnswer);
    });
}

function resetState() {
    nextButton.style.display = 'none';
    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === 'true';
    if (isCorrect) {
        selectedBtn.classList.add('correct');
        score++;
    } else {
        selectedBtn.classList.add('incorrect');
    }
    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === 'true') {
            button.classList.add('correct');
        }
        button.disabled = true;
    });
    nextButton.style.display = 'block';
}

nextButton.addEventListener('click', () => {
    if (currquesindex < question.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

function handleNextButton() {
    currquesindex++;
    if (currquesindex < question.length) {
        showQuestion();
    } else {
        showScore();
    }
}

function showScore() {
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${question.length}!`;
    nextButton.innerHTML = 'Play Again';
    nextButton.style.display = 'block';
}

startQuiz();