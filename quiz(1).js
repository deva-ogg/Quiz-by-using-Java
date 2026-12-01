// Quiz questions (Easy -> Medium -> Hard)
const quizQuestions = [
  { question: "How many continents are there on Earth?", answer: "7" },
  { question: "What is the chemical symbol for water?", answer: "h2o" },
  { question: "What is the square root of 144?", answer: "12" },
  { question: "Which keyword declares a constant in JavaScript?", answer: "const" },
  { question: "What does typeof null return in JavaScript?", answer: "object" },
  { question: "Which data structure follows LIFO?", answer: "stack" },
  { question: "What is 2 to the power 10?", answer: "1024" }
];

// Function to run the quiz
function runQuiz() {
  let score = 0;

  for (let i = 0; i < quizQuestions.length; i++) {
    let userAnswer = prompt(quizQuestions[i].question);

    if (userAnswer && userAnswer.toLowerCase().trim() === quizQuestions[i].answer) {
      alert("Correct!");
      score++;
    } else {
      alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
    }
  }

  alert("Quiz Over! Your score is " + score + " out of " + quizQuestions.length);
}

runQuiz();
