import React, { useEffect, useRef, useState } from "react";

const Quiz = () => {
  const questions = [
    {
      question:
        "Which React hook is used to handle side-effects like fetching data or manually changing the DOM?",
      options: ["useState", "useEffect", "useContext", "useReducer"],
      answer: "useEffect",
    },
    {
      question:
        "Which CSS property is a shorthand used to set the spacing  b/w rows and columns in a Grid layout?",
      options: ["margin", "padding", "gap", "space"],
      answer: "gap",
    },
    {
      question:
        "Which JavaScript keyword declares a block-scoped variable that can be reassigned (mutable)?",
      options: ["var", "let", "const", "function"],
      answer: "let",
    },
    {
      question:
        "Which HTML attribute provides alternative text for an image if it fails to load?",
      options: ["src", "title", "alt", "href"],
      answer: "alt",
    },
    {
      question:
        "Which CSS selector is used to target an element with a specific id attribute?",
      options: [".my-id", "#my-id", "@my-id", "*my-id"],
      answer: "#my-id",
    },
    {
      question:
        "What is the scope of a variable declared with const in JavaScript?",
      options: ["Global scope only", "Block scope", "Function scope", "Document scope"],
      answer: "Block scope",
    },
    {
      question:
        "What is the full form of CSS?",
      options: [
        "Computer Style Sheets",
        "Cascading Style Sheets",
        "Creative Style Sheets",
        "Colorful Style Sheets",
      ],
      answer:
        "Cascading Style Sheets",
    },
    {
      question:
        "Which Flexbox property is primarily used to align flex items along the main axis?",
      options: [
        "align-items",
        "align-content",
        "justify-content",
        "flex-direction",
      ],
      answer: "justify-content",
    },
    {
      question:
        "Which CSS property is used on a grid container to define the line names and track sizing of columns?",
      options: [
        "grid-template-rows",
        "grid-column-gap",
        "grid-auto-columns",
        " grid-template-columns",
      ],
      answer: "grid-template-columns",
    },

    {
      question:
        "An element with position: absolute; is positioned relative to which of the following?",
      options: [
        "Its closest ancestor that has a position value other than static.",
        "The nearest sibling element directly above it in the HTML markup.",
        "Its original position in the normal document flow always.",
        "The user's current scroll position on the screen.",
      ],
      answer:
        "Its closest ancestor that has a position value other than static.",
    },
  ];
  const [current, setCurrent] = useState(0);
  const CurrentQuestions = questions[current];
  const [selected, setSelected] = useState("");
  const [score, setScore] = useState(0);

  const [time, setTime] = useState(20);
  const timeRef = useRef(null);
  const [finished, setFinished] = useState(false);
  const [start, setStart] = useState(true);
  const [answer, setAnswer] = useState({});

  const currentHandle = () => {
    clearInterval(timeRef.current);

    if (current === questions.length - 1) {
      setFinished(true);
      return;
    }

    setCurrent(current + 1);
    setSelected("");
    setTime(20);
  };
  const prevHandle = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const handleAnswer = (opt) => {
    if (selected) return;

    setSelected(opt);
    setAnswer((Previous) => ({
      ...Previous,
      [current]: opt,
    }));
    if (opt === CurrentQuestions.answer) {
      setScore((prev) => prev + 1);
    }
  };

  useEffect(() => {
    if (start) return;
    if (finished) return;
    timeRef.current = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(timeRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timeRef.current);
  }, [current, finished,start]);

  useEffect(() => {
    if (time === 0 && !finished) {
      currentHandle();
    }
  }, [time, finished,start]);

  function restartQuiz() {
    clearInterval(timeRef.current);

    setFinished(false);
    setTime(20);
    setCurrent(0);
    setScore(0);
    setSelected("");
    setStart(true);
    setAnswer({});
  }

  function startQuiz() {
    clearInterval(timeRef.current);

    setStart(false);
    setTime(20);
    setCurrent(0);
    // setScore(0);
    setSelected("");
  }

  if (finished) {
    return (
      <div className="main">
        <div className="end-page">
          <h1 id="quiz-end">
            <span>Q</span>uiz <span>C</span>ompleted
          </h1>
          <h2 id="quiz-score">
            <span>Y</span>our <span>F</span>inel <span>S</span>core: {score}/
            {questions.length}
          </h2>
          <button onClick={restartQuiz} className="next-btn play-again">
            {" "}
            Play Again{" "}
          </button>
        </div>
      </div>
    );
  }

  if (start) {
    return (
      <div className="main">
        <div className="end-page">
          <h1 id="quiz-end">
            <span>Q</span>uiz <span>S</span>tart
          </h1>

          <button onClick={startQuiz} className="next-btn play-again">
            {" "}
            Play
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="main">
      <div className="paper">
        {/* head */}
        <div className="head">
          <h1>MY Quiz Question</h1>
          <h2> <span>O</span>ur <span>h</span>appiness <span>l</span>ies <span>i</span>n <span>y</span>our <span>s</span>uccess</h2>
        </div>
        {/* info */}
        <div className="info">
          <div className="duration">
            <span>
              Question {current + 1} of {questions.length}
            </span>
            <span>Time : {time}s</span>
            <span>score : {score}</span>
          </div>
          <div className="progress">
            <div
              className="progress-fill"
              style={{
                width: `${((current + 1) / questions.length) * 100}%`,
              }}
            ></div>
          </div>
        </div>

        {/* Quizquestion */}
        <div className="question">
          <p>{CurrentQuestions.question}</p>
          <div className="buttons">
            {CurrentQuestions.options.map((option) => (
              <button
                onClick={() => handleAnswer(option)}
                className={
                  answer[current] === option
                    ? option === CurrentQuestions.answer
                      ? "correct"
                      : "Wrong"
                    : ""
                }
                key={option}
                disabled={Boolean(answer[current])}
              >
                {option}
              </button>
            ))}
          </div>
          <div className="pre-next">
            <button onClick={prevHandle} className="pre-btn">
              Previous
            </button>
            <button onClick={currentHandle} id="next-btn">
              {current === questions.length - 1 ? "Finish" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Quiz;
