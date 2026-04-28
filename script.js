const questions = [
  {
    question: "Which language is used to style web pages?",
    answers: [
      { text: "HTML", correct: false },
      { text: "CSS", correct: true },
      { text: "Python", correct: false },
      { text: "C++", correct: false }
    ]
  },
  {
    question: "What does JS stand for in web development?",
    answers: [
      { text: "JavaSource", correct: false },
      { text: "Just Style", correct: false },
      { text: "JavaScript", correct: true },
      { text: "Joined Syntax", correct: false }
    ]
  },
  {
    question: "Which HTML tag is commonly used for the largest page heading?",
    answers: [
      { text: "<heading>", correct: false },
      { text: "<h1>", correct: true },
      { text: "<title>", correct: false },
      { text: "<p>", correct: false }
    ]
  },
  {
    question: "Which company created the JavaScript language?",
    answers: [
      { text: "Netscape", correct: true },
      { text: "Microsoft", correct: false },
      { text: "Google", correct: false },
      { text: "Apple", correct: false }
    ]
  },
  {
    question: "What keyword is used to declare a variable in modern JavaScript?",
    answers: [
      { text: "paint", correct: false },
      { text: "make", correct: false },
      { text: "let", correct: true },
      { text: "value", correct: false }
    ]
  }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const progressElement = document.getElementById("progress");
const scoreElement = document.getElementById("score");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  nextButton.textContent = "Next Question";
  scoreElement.textContent = `Score: ${score}`;
  showQuestion();
}

function showQuestion() {
  resetState();

  const currentQuestion = questions[currentQuestionIndex];
  const questionNumber = currentQuestionIndex + 1;

  progressElement.textContent = `Question ${questionNumber} of ${questions.length}`;
  questionElement.textContent = currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.className = "answer-btn";
    button.dataset.correct = answer.correct;
    button.addEventListener("click", selectAnswer);
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.classList.add("hidden");

  while (answerButtons.firstChild) {
    answerButtons.removeChild(answerButtons.firstChild);
  }
}

function selectAnswer(event) {
  const selectedButton = event.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  if (isCorrect) {
    score += 1;
    scoreElement.textContent = `Score: ${score}`;
  }

  Array.from(answerButtons.children).forEach((button) => {
    const buttonIsCorrect = button.dataset.correct === "true";
    button.classList.add(buttonIsCorrect ? "correct" : "wrong");
    button.disabled = true;
  });

  nextButton.classList.remove("hidden");
}

function showScore() {
  resetState();
  progressElement.textContent = "Quiz Complete";
  questionElement.textContent = `You scored ${score} out of ${questions.length}!`;

  const message = document.createElement("p");
  message.textContent = score === questions.length
    ? "Perfect score. You are ready for your next project."
    : "Nice work. Try again and see if you can beat your score.";
  answerButtons.appendChild(message);

  nextButton.textContent = "Play Again";
  nextButton.classList.remove("hidden");
}

function handleNextButton() {
  currentQuestionIndex += 1;

  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showScore();
  }
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length && nextButton.textContent !== "Play Again") {
    handleNextButton();
  } else {
    startQuiz();
  }
});

startQuiz();
