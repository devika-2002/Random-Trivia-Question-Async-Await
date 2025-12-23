const questionElement = document.getElementById("questionText");
const category = document.getElementById("category");
const difficulty = document.getElementById("difficulty");

const answer = document.getElementById("answer");
const error = document.getElementById("error");

const showAnswerBtn = document.getElementById("showAnswerBtn");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");

let correctAnswer = "";

async function fetchQuestion() {
  try {
    answer.textContent = "";
    error.textContent = "";

    showAnswerBtn.disabled = false;
    nextQuestionBtn.disabled = true;

    const response = await fetch(
      "https://the-trivia-api.com/v2/questions?limit=1"
    );

    if (!response.ok) {
      throw new Error("Something went wrong while fetching data");
    }

    const data = await response.json();
    const questionData = data[0];

    questionElement.textContent = questionData.question.text;
    category.textContent = "Category: " + questionData.category;
    difficulty.textContent = "Difficulty: " + questionData.difficulty;

    correctAnswer = questionData.correctAnswer;

  } catch (err) {
    error.textContent = err.message;
  }
}

fetchQuestion();

showAnswerBtn.addEventListener("click", function () {
  answer.textContent = "Answer: " + correctAnswer;
  showAnswerBtn.disabled = true;
  nextQuestionBtn.disabled = false;
});

nextQuestionBtn.addEventListener("click", function () {
  fetchQuestion();
});


