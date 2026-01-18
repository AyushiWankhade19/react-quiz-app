import { useState } from "react";
import "./App.css";

const questions = [
  {
    question: "What does HTML stand for?",
    options: [
      "Hyper Tool Markup Language",
      "Hyper Text Markup Language",
      "High Text Markup Language",
      "Hyperlinks Text Mark Language"
    ],
    correctAnswer: 1
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Colorful Style Sheets",
      "Cascading Style Sheets",
      "Computer Style Sheets"
    ],
    correctAnswer: 2
  },
  {
    question: "What does JS stand for?",
    options: ["Java Source", "JavaScript", "Just Script", "Jumbo Script"],
    correctAnswer: 1
  },
  {
    question: "React is mainly used for?",
    options: ["Backend", "Frontend", "Database", "Game Dev"],
    correctAnswer: 1
  },
  {
    question: "Which one is a JS framework?",
    options: ["Laravel", "Django", "React", "Spring"],
    correctAnswer: 2
  }
];

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);

  const handleNext = () => {
    if (selectedOption === questions[currentQuestion].correctAnswer) {
      setScore(score + 1);
    }

    setShowFeedback(false);
    setSelectedOption(null);

    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleSelect = (index) => {
    if (selectedOption !== null) return;
    setSelectedOption(index);
    setShowFeedback(true);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setSelectedOption(null);
    setShowResult(false);
    setShowFeedback(false);
  };

  const progressPercent =
    ((currentQuestion + 1) / questions.length) * 100;

  return (
    <div className="container">
      <h1>Quiz App</h1>

      {/* Progress Bar */}
      {!showResult && (
        <div className="progress-bar">
          <div
            className="progress"
            style={{ width: `${progressPercent}%` }}
          ></div>
        </div>
      )}

      {showResult ? (
        <div className="result-box">
          <h2>Your Score: {score}</h2>
          <p>Total Questions: {questions.length}</p>
          <button onClick={restartQuiz}>Restart Quiz</button>
        </div>
      ) : (
        <div className="quiz-box">
          <h3>
            Question {currentQuestion + 1} of {questions.length}
          </h3>

          <h2>{questions[currentQuestion].question}</h2>

          {questions[currentQuestion].options.map((option, index) => {
            let className = "option";

            if (selectedOption !== null) {
              if (index === questions[currentQuestion].correctAnswer) {
                className += " correct";
              } else if (index === selectedOption) {
                className += " wrong";
              }
            }

            if (selectedOption === index) {
              className += " selected";
            }

            return (
              <label key={index} className={className}>
                <input
                  type="radio"
                  name="option"
                  disabled={selectedOption !== null}
                  checked={selectedOption === index}
                  onChange={() => handleSelect(index)}
                />
                {option}
              </label>
            );
          })}

          {showFeedback && (
            <p className="feedback">
              {selectedOption ===
              questions[currentQuestion].correctAnswer
                ? "Correct Answer 🥳"
                : "Wrong Answer 😢"}
            </p>
          )}

          <button
            onClick={handleNext}
            disabled={selectedOption === null}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
