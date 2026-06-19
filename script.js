const questions = {
    low: [
        {
            question: "What is the capital of France?",
            options: ["Paris", "London", "Berlin", "Madrid"],
            correct: 0
        },
        {
            question: "Which planet is known as the Red Planet?",
            options: ["Venus", "Mars", "Jupiter", "Saturn"],
            correct: 1
        },
        {
            question: "What is 2 + 2?",
            options: ["3", "4", "5", "6"],
            correct: 1
        },
        {
            question: "Who wrote 'Romeo and Juliet'?",
            options: ["Shakespeare", "Dickens", "Austen", "Hemingway"],
            correct: 0
        },
        {
            question: "What is the largest ocean on Earth?",
            options: ["Atlantic", "Indian", "Arctic", "Pacific"],
            correct: 3
        },
        {
            question: "How many continents are there?",
            options: ["5", "6", "7", "8"],
            correct: 2
        },
        {
            question: "What color is a banana?",
            options: ["Red", "Blue", "Yellow", "Green"],
            correct: 2
        },
        {
            question: "Which animal is known as the 'King of the Jungle'?",
            options: ["Tiger", "Lion", "Elephant", "Giraffe"],
            correct: 1
        },
        {
            question: "What is the boiling point of water in Celsius?",
            options: ["0", "50", "100", "150"],
            correct: 2
        },
        {
            question: "Which language is primarily spoken in Brazil?",
            options: ["Spanish", "Portuguese", "French", "English"],
            correct: 1
        },
        {
            question: "What is the color of the sky on a clear day?",
            options: ["Green", "Blue", "Red", "Yellow"],
            correct: 1
        },
        {
            question: "How many legs does a spider have?",
            options: ["6", "8", "10", "12"],
            correct: 1
        },
        {
            question: "What do bees make?",
            options: ["Milk", "Honey", "Bread", "Cheese"],
            correct: 1
        },
        {
            question: "Which day comes after Friday?",
            options: ["Thursday", "Saturday", "Sunday", "Monday"],
            correct: 1
        },
        {
            question: "What is the opposite of hot?",
            options: ["Warm", "Cold", "Wet", "Dry"],
            correct: 1
        },
        {
            question: "How many wheels does a bicycle have?",
            options: ["1", "2", "3", "4"],
            correct: 1
        }
    ],
    medium: [
        {
            question: "What is the chemical symbol for gold?",
            options: ["Go", "Gd", "Au", "Ag"],
            correct: 2
        },
        {
            question: "In which year did World War II end?",
            options: ["1944", "1945", "1946", "1947"],
            correct: 1
        },
        {
            question: "What is the square root of 144?",
            options: ["10", "11", "12", "13"],
            correct: 2
        },
        {
            question: "Who painted the Mona Lisa?",
            options: ["Van Gogh", "Picasso", "Da Vinci", "Michelangelo"],
            correct: 2
        },
        {
            question: "What is the capital of Australia?",
            options: ["Sydney", "Melbourne", "Canberra", "Perth"],
            correct: 2
        },
        {
            question: "Which element has atomic number 1?",
            options: ["Helium", "Hydrogen", "Lithium", "Beryllium"],
            correct: 1
        },
        {
            question: "What is the longest river in the world?",
            options: ["Amazon", "Nile", "Yangtze", "Mississippi"],
            correct: 1
        },
        {
            question: "In programming, what does 'HTML' stand for?",
            options: ["HyperText Markup Language", "High Tech Modern Language", "Home Tool Markup Language", "Hyper Transfer Markup Language"],
            correct: 0
        },
        {
            question: "What is the currency of Japan?",
            options: ["Won", "Yen", "Ringgit", "Baht"],
            correct: 1
        },
        {
            question: "Which planet is closest to the Sun?",
            options: ["Venus", "Earth", "Mercury", "Mars"],
            correct: 2
        },
        {
            question: "What is the capital of Canada?",
            options: ["Toronto", "Vancouver", "Ottawa", "Montreal"],
            correct: 2
        },
        {
            question: "Which gas do plants absorb from the atmosphere?",
            options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
            correct: 2
        },
        {
            question: "What is 15 divided by 3?",
            options: ["3", "4", "5", "6"],
            correct: 2
        },
        {
            question: "Who wrote 'Pride and Prejudice'?",
            options: ["Emily Brontë", "Jane Austen", "Charlotte Brontë", "Mary Shelley"],
            correct: 1
        },
        {
            question: "What is the largest desert in the world?",
            options: ["Sahara", "Gobi", "Antarctic", "Arabian"],
            correct: 0
        },
        {
            question: "Which programming language uses 'print' for output?",
            options: ["Java", "C++", "Python", "JavaScript"],
            correct: 2
        }
    ],
    high: [
        {
            question: "What is the value of π (pi) to two decimal places?",
            options: ["3.14", "3.15", "3.16", "3.17"],
            correct: 0
        },
        {
            question: "In which year was the first iPhone released?",
            options: ["2006", "2007", "2008", "2009"],
            correct: 1
        },
        {
            question: "What is the chemical formula for table salt?",
            options: ["NaCl", "KCl", "CaCl2", "MgCl2"],
            correct: 0
        },
        {
            question: "Who discovered penicillin?",
            options: ["Fleming", "Pasteur", "Jensen", "Koch"],
            correct: 0
        },
        {
            question: "What is the capital of Bhutan?",
            options: ["Thimphu", "Kathmandu", "Dhaka", "Colombo"],
            correct: 0
        },
        {
            question: "Which programming language was created by Guido van Rossum?",
            options: ["Java", "C++", "Python", "Ruby"],
            correct: 2
        },
        {
            question: "What is the speed of light in vacuum (approximately)?",
            options: ["3 x 10^8 m/s", "3 x 10^6 m/s", "3 x 10^10 m/s", "3 x 10^4 m/s"],
            correct: 0
        },
        {
            question: "In chess, how many squares are on a standard board?",
            options: ["64", "81", "100", "49"],
            correct: 0
        },
        {
            question: "What is the hardest natural substance on Earth?",
            options: ["Gold", "Iron", "Diamond", "Platinum"],
            correct: 2
        },
        {
            question: "Which element is represented by the symbol 'Fe'?",
            options: ["Fluorine", "Iron", "Fermium", "Francium"],
            correct: 1
        },
        {
            question: "What is the atomic number of carbon?",
            options: ["4", "6", "8", "12"],
            correct: 1
        },
        {
            question: "Who developed the theory of relativity?",
            options: ["Newton", "Einstein", "Galileo", "Tesla"],
            correct: 1
        },
        {
            question: "What is the capital of New Zealand?",
            options: ["Auckland", "Wellington", "Christchurch", "Dunedin"],
            correct: 1
        },
        {
            question: "Which programming paradigm does JavaScript primarily use?",
            options: ["Functional", "Object-Oriented", "Procedural", "All of the above"],
            correct: 3
        },
        {
            question: "What is the chemical symbol for silver?",
            options: ["Si", "Ag", "Au", "Fe"],
            correct: 1
        },
        {
            question: "In which year did the Berlin Wall fall?",
            options: ["1987", "1988", "1989", "1990"],
            correct: 2
        }
    ]
};

let currentLevel = '';
let currentQuestionIndex = 0;
let score = 0;
let currentQuestions = [];
let selectedIndex = -1;

const startScreen = document.getElementById('start-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const questionEl = document.getElementById('question');
const liveScoreEl = document.getElementById('live-score');
const optionsEl = document.getElementById('options');
const submitBtn = document.getElementById('submit-btn');
const feedbackEl = document.getElementById('feedback');
const correctAnswerEl = document.getElementById('correct-answer');
const nextBtn = document.getElementById('next-btn');
const scoreEl = document.getElementById('score');
const restartBtn = document.getElementById('restart-btn');

document.getElementById('low-btn').addEventListener('click', () => startQuiz('low'));
document.getElementById('medium-btn').addEventListener('click', () => startQuiz('medium'));
document.getElementById('high-btn').addEventListener('click', () => startQuiz('high'));

function startQuiz(level) {
    currentLevel = level;
    const allQuestions = questions[level];
    // Randomly select 10 questions from the available questions
    const shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    currentQuestions = shuffled.slice(0, 10);
    currentQuestionIndex = 0;
    score = 0;
    selectedIndex = -1;
    startScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    updateLiveScore();
    showQuestion();
}

function showQuestion() {
    selectedIndex = -1;
    const q = currentQuestions[currentQuestionIndex];
    questionEl.textContent = q.question;
    const optionBtns = optionsEl.querySelectorAll('.option-btn');
    optionBtns.forEach((btn, index) => {
        btn.textContent = q.options[index];
        btn.disabled = false;
        btn.classList.remove('selected');
        btn.onclick = () => selectOption(index);
    });
    submitBtn.classList.add('hidden');
    feedbackEl.classList.add('hidden');
}

function selectOption(index) {
    selectedIndex = index;
    const optionBtns = optionsEl.querySelectorAll('.option-btn');
    optionBtns.forEach((btn, i) => {
        btn.classList.toggle('selected', i === index);
    });
    submitBtn.classList.remove('hidden');
}

submitBtn.addEventListener('click', () => {
    if (selectedIndex === -1) return;
    const q = currentQuestions[currentQuestionIndex];
    const optionBtns = optionsEl.querySelectorAll('.option-btn');
    optionBtns.forEach(btn => btn.disabled = true);
    if (selectedIndex === q.correct) {
        score++;
        updateLiveScore();
    }
    correctAnswerEl.textContent = `Correct answer: ${q.options[q.correct]}`;
    submitBtn.classList.add('hidden');
    feedbackEl.classList.remove('hidden');
});

function updateLiveScore() {
    liveScoreEl.textContent = `Score: ${score}/10`;
}

nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');
    scoreEl.textContent = `Your Score: ${score}/10`;
}

restartBtn.addEventListener('click', () => {
    resultScreen.classList.add('hidden');
    startScreen.classList.remove('hidden');
});