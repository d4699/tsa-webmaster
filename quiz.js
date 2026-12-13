// ===========================================================
// Example quiz. These 3 questions are SAMPLES only.
// Replace them with questions based on your team's own research.
//
// Each question needs:
//   question: the text shown
//   options:  a list of answer choices
//   answer:   the index of the correct option (0 = first)
//   explain:  shown after the user answers
// ===========================================================

const questions = [
  {
    question: "SAMPLE: What does \"AI\" stand for?",
    options: ["Automated Internet", "Artificial Intelligence", "Advanced Input", "Algorithmic Interface"],
    answer: 1,
    explain: "AI stands for Artificial Intelligence.",
  },
  {
    question: "SAMPLE: What does a machine learning model learn from?",
    options: ["Data", "Electricity", "The keyboard", "Nothing — it's pre-programmed"],
    answer: 0,
    explain: "Machine learning models find patterns in data they are trained on.",
  },
  {
    question: "SAMPLE: Can an AI model be biased?",
    options: ["No, computers are always neutral", "Yes, if its training data is biased"],
    answer: 1,
    explain: "A model can pick up bias from the data it learns from.",
  },
];

// ---------- Quiz logic (you probably won't need to change this) ----------

let current = 0;
let score = 0;

const questionEl = document.getElementById("quiz-question");
const optionsEl = document.getElementById("quiz-options");
const feedbackEl = document.getElementById("quiz-feedback");
const progressEl = document.getElementById("quiz-progress");
const progressFill = document.getElementById("progress-fill");
const nextBtn = document.getElementById("quiz-next");

function showQuestion() {
  const q = questions[current];
  progressEl.textContent = `Question ${current + 1} of ${questions.length}`;
  progressFill.style.width = `${(current / questions.length) * 100}%`;
  questionEl.textContent = q.question;
  feedbackEl.textContent = "";
  nextBtn.disabled = true;
  optionsEl.innerHTML = "";

  q.options.forEach((text, i) => {
    const btn = document.createElement("button");
    btn.className = "quiz-option";
    btn.textContent = text;
    btn.addEventListener("click", () => checkAnswer(i));
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(choice) {
  const q = questions[current];
  const buttons = optionsEl.querySelectorAll(".quiz-option");

  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add("correct");
    else if (i === choice) btn.classList.add("wrong");
  });

  if (choice === q.answer) {
    score++;
    feedbackEl.textContent = "Correct! " + q.explain;
  } else {
    feedbackEl.textContent = "Not quite. " + q.explain;
  }
  nextBtn.disabled = false;
}

function showResults() {
  progressFill.style.width = "100%";
  progressEl.textContent = "Quiz complete";
  questionEl.textContent = `You scored ${score} out of ${questions.length}.`;
  optionsEl.innerHTML = "";
  feedbackEl.textContent = "";
  nextBtn.textContent = "Try again";
  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  if (current >= questions.length) {
    // Restart
    current = 0;
    score = 0;
    nextBtn.textContent = "Next";
    showQuestion();
    return;
  }
  current++;
  if (current < questions.length) showQuestion();
  else showResults();
});

showQuestion();
