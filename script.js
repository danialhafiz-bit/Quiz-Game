// DOM Elements
const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startButton = document.getElementById("start-btn");
const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers-container");
const currentQuestionSpan = document.getElementById("current-question");
const totalQuestionsSpan = document.getElementById("total-questions");
const scoreSpan = document.getElementById("score");
const finalScoreSpan = document.getElementById("final-score");
const maxScoreSpan = document.getElementById("max-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-btn");
const progressBar = document.getElementById("progress");

const quizQuestions = [
  {
    question: "What is the main purpose of programming?",
    answers: [
      { text: "To decorate computers", correct: false },
      { text: "To give instructions to a computer", correct: true },
      { text: "To store pictures", correct: false },
      { text: "To shut down a system", correct: false },
    ],
  },
  {
    question: "Which of the following is a programming language",
    answers: [
      { text: "HTML", correct: true },
      { text: "Google Chrome", correct: false },
      { text: "Windows", correct: false },
      { text: "Microsoft Word", correct: false },
    ],
  },
  {
    question: "What is HTML mainly used for?",
    answers: [
      { text: "Performing calculations", correct: false },
      { text: "Designing graphics", correct: false },
      { text: "Building the structure of a website", correct: true },
      { text: "Managing databases", correct: false },
    ],
  },
  {
    question: "What is the purpose of CSS?",
    answers: [
      { text: "Storing data", correct: false },
      { text: "Controlling program logic", correct: false },
      { text: "Styling and designing websites", correct: true },
      { text: "Running servers", correct: false },
    ],
  },
  {
    question: "What is JavaScript commonly used for?",
    answers: [
      { text: "Styling websites", correct: false },
      { text: "Adding interactivity and logic", correct: true },
      { text: "Managing databases", correct: false },
      { text: "Editing images", correct: false },
    ],
  },
  {
    question: "What does a “bug” mean in programming?",
    answers: [
      { text: "A computer virus", correct: false },
      { text: "A new feature", correct: false },
      { text: "An error in the code", correct: true },
      { text: "A corrupted file", correct: false },
    ],
  },
  {
    question: "Which of the following is a variable in JavaScript?",
    answers: [
      { text: "if (x > 5)", correct: false },
      { text: "let age = 20;", correct: true },
      { text: "<div></div>", correct: false },
      { text: "console.log()", correct: false },
    ],
  },
  {
    question: "What is the purpose of an if statement?",
    answers: [
      { text: "To repeat code", correct: false },
      { text: "To store data", correct: false },
      { text: "To make decisions based on conditions", correct: true },
      { text: "To stop a program", correct: false },
    ],
  },
  {
    question: "A front-end developer mainly focuses on…",
    answers: [
      { text: "Databases and servers", correct: false },
      { text: "System security", correct: false },
      { text: "User interface and user interaction", correct: true },
      { text: "Computer hardware", correct: false },
    ],
  },
  {
    question: "Which framework/library is commonly used in Front-End Development?",
    answers: [
      { text: "Django", correct: false },
      { text: "Laravel", correct: false },
      { text: "React", correct: true },
      { text: "Flask", correct: false },
    ],
  },
];

// QUIZ STATE VARS
let currentQuestionIndex = 0;
let score = 0;
let answersDisabled = false;

totalQuestionsSpan.textContent = quizQuestions.length;
maxScoreSpan.textContent = quizQuestions.length;

// event listeners
startButton.addEventListener("click", startQuiz);
restartButton.addEventListener("click", restartQuiz);

function startQuiz() {
  // reset vars
  currentQuestionIndex = 0;
  score = 0;
  scoreSpan.textContent = 0;

  startScreen.classList.remove("active");
  quizScreen.classList.add("active");

  showQuestion();
}

function showQuestion() {
  // reset state
  answersDisabled = false;

  const currentQuestion = quizQuestions[currentQuestionIndex];

  currentQuestionSpan.textContent = currentQuestionIndex + 1;

  const progressPercent = (currentQuestionIndex / quizQuestions.length) * 100;
  progressBar.style.width = progressPercent + "%";

  questionText.textContent = currentQuestion.question;

  answersContainer.innerHTML = "";

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");

    // what is dataset? it's a property of the button element that allows you to store custom data
    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);

    answersContainer.appendChild(button);
  });
}

function selectAnswer(event) {
  // optimization check
  if (answersDisabled) return;

  answersDisabled = true;

  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  // Here Array.from() is used to convert the NodeList returned by answersContainer.children into an array, this is because the NodeList is not an array and we need to use the forEach method
  Array.from(answersContainer.children).forEach((button) => {
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
    } else if (button === selectedButton) {
      button.classList.add("incorrect");
    }
  });

  if (isCorrect) {
    score++;
    scoreSpan.textContent = score;
  }

  setTimeout(() => {
    currentQuestionIndex++;

    // check if there are more questions or if the quiz is over
    if (currentQuestionIndex < quizQuestions.length) {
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

  const percentage = (score / quizQuestions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Perfect! You're a genius!";
  } else if (percentage >= 80) {
    resultMessage.textContent = "Great job! You know your stuff!";
  } else if (percentage >= 60) {
    resultMessage.textContent = "Good effort! Keep learning!";
  } else if (percentage >= 40) {
    resultMessage.textContent = "Not bad! Try again to improve!";
  } else {
    resultMessage.textContent = "Keep studying! You'll get better!";
  }
}

function restartQuiz() {
  resultScreen.classList.remove("active");

  startQuiz();
}