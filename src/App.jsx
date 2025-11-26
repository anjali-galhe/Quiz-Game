import { useState, useEffect} from "react";
import "./App.css";
export default function Ouiz() {
  const questions =[
    {
  question: "What is the capital of India?",
  options: ["Mumbai", "Kolkata", "New Delhi"],
  answer: "New Delhi"
},
{
  question: "Who is known as the Father of the Nation?",
  options: ["Bhagat Singh", "Mahatma Gandhi", "Subhash Chandra Bose"],
  answer: "Mahatma Gandhi"
},
{
  question: "Which planet is known as the Red Planet?",
  options: ["Earth", "Mars", "Jupiter"],
  answer: "Mars"
},
{
  question: "Who wrote the National Anthem of India?",
  options: ["Sarojini Naidu", "Bankim Chandra Chatterjee", "Rabindranath Tagore"],
  answer: "Rabindranath Tagore"
},
{
  question: "What is the largest continent in the world?",
  options: ["Africa", "Asia", "Europe"],
  answer: "Asia"
},

{
  question: "Which country is known as the Land of the Rising Sun?",
  options: ["China", "Japan", "South Korea"],
  answer: "Japan"
},
{
  question: "What is the chemical symbol of Gold?",
  options: ["Go", "Au", "Gd"],
  answer: "Au"
},
{
  question: "What is the largest ocean in the world?",
  options: ["Arctic Ocean", "Indian Ocean", "Pacific Ocean"],
  answer: "Pacific Ocean"
},
{
  question: "Who discovered gravity?",
  options: ["Albert Einstein", "Isaac Newton", "Galileo Galilei"],
  answer: "Isaac Newton"
},
{
  question: "Which is the highest mountain peak in India?",
  options: ["Kangchenjunga", "Mount Everest", "Nanda Devi"],
  answer: "Kangchenjunga"
},

{
  question: "Where is the RBI headquarters located?",
  options: ["Delhi", "Kolkata", "Mumbai"],
  answer: "Mumbai"
},
{
  question: "What is the full form of GDP?",
  options: ["Gross Domestic Product", "General Development Plan", "Global Demand Percentage"],
  answer: "Gross Domestic Product"
},
{
  question: "Which Mughal emperor built the Red Fort?",
  options: ["Akbar", "Shah Jahan", "Aurangzeb"],
  answer: "Shah Jahan"
},
{
  question: "Who gave the slogan 'Inquilab Zindabad'?",
  options: ["Mahatma Gandhi", "Bhagat Singh", "Subhash Chandra Bose"],
  answer: "Bhagat Singh"
},
{
  question: "Which Indian state has the longest coastline?",
  options: ["Kerala", "Maharashtra", "Gujarat"],
  answer: "Gujarat"
}
  ]
  const [index,setIndex] = useState(0);
  const [score,setScore] = useState(0);
  const[ time,setTime] = useState(15);
  const [ selected,setSelected] =useState(null);
  const [showResult,setShowResult]= useState(false);
  const current = questions[index];
  //timer 
  useEffect(()=> {
    if(showResult) return;
    if(time===0) {
      nextQuestion();
      return;
    }
    const timer = setTimeout(() =>{
      setTime(time - 1);
    },1000);
    return()=> clearTimeout(timer);
  },[time,showResult]);
function checkAnswer(option) {
    if (selected !== null) return;

    setSelected(option);

    if (option === current.answer) {
      setScore(score + 1);
    }
  }

  function nextQuestion() {
    if (index + 1 === questions.length) {
      setShowResult(true);
      localStorage.setItem("quizScore", score);
      return;
    }

    setIndex(index + 1);
    setSelected(null);
    setTime(15);
  }

  function restartQuiz() {
    setIndex(0);
    setScore(0);
    setSelected(null);
    setShowResult(false);
    setTime(15);
  }

  // RESULT SCREEN
  if (showResult) {
    return (
      <div className="quiz-container">
        <h1>Quiz Completed 🎉</h1>
        <h2>Your Score: {score}</h2>

        <button className="next-btn" onClick={restartQuiz}>
          Restart Quiz
        </button>

        <p className="score-text">
          Last Score Saved: {localStorage.getItem("quizScore")}
        </p>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">Quiz Game</h1>

      <h3>
        Question {index + 1} / {questions.length}
      </h3>

      <h2 className="quiz-question">{current.question}</h2>

      <p>Time Left: {time}s</p>

      <div className="options-box">
        {current.options.map((opt) => {
          let className = "option-btn";

          if (selected !== null) {
            if (opt === current.answer) className += " correct";
            else if (opt === selected) className += " wrong";
            else className += " disabled";
          }

          return (
            <button
              key={opt}
              className={className}
              onClick={() => checkAnswer(opt)}
              disabled={selected !== null}
            >
              {opt}
            </button>
          );
        })}
      </div>

      <button className="next-btn" onClick={nextQuestion}>
        Next
      </button>
    </div>
  );
}