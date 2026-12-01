# JavaScript Console Quiz Game (Lab 4)

A simple quiz game that runs entirely in the browser console. It asks questions with `prompt()`, gives feedback with `alert()`, and shows the final score at the end.

## Concepts used
- **Array of objects** (`quizQuestions`) to store questions and answers
- **Function** (`runQuiz()`) to hold the quiz logic
- **for loop** to go through each question
- **`toLowerCase()` and `trim()`** so answers match regardless of case or extra spaces
- **if / else** to check answers
- **Score variable** to count correct answers

## How to run
1. Open any web page in Chrome / Edge / Firefox.
2. Press `F12` (or right-click → Inspect) and open the **Console** tab.
3. Copy all the code from `quiz.js`, paste it into the console, and press **Enter**.
   (Chrome may ask you to type `allow pasting` first — type it, press Enter, then paste again.)
4. Answer each question in the popup, read the feedback, and see your final score.

## Sample output
```
Q1: How many continents are there on Earth? -> " 7 " -> Correct!
Q2: What is the chemical symbol for water? -> "h2o" -> Correct!
Q5: What does typeof null return in JavaScript? -> "null" -> Wrong! The correct answer is: object
...
Quiz Over! Your score is 6 out of 7
```
