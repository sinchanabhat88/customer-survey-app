import React, { useState, useEffect } from "react";
import questions from "../data/questions";
import Question from "./Question";

function Survey({ onComplete }) {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});

  const sessionId = React.useMemo(() => {
    return "session_" + Date.now();
  }, []);

  useEffect(() => {
    localStorage.setItem("sessionId", sessionId);
  }, [sessionId]);

  const handleAnswer = (value) => {
    const qId = questions[current].id;

    const updated = {
      ...answers,
      [qId]: value
    };

    setAnswers(updated);
    localStorage.setItem(sessionId, JSON.stringify(updated));
  };

  const next = () => {
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      if (window.confirm("Submit survey?")) {
        localStorage.setItem("status_" + sessionId, "COMPLETED");
        onComplete();
      }
    }
  };

  const prev = () => {
    if (current > 0) setCurrent(current - 1);
  };

  return (
    <div className="card">
      <h3>{current + 1} / {questions.length}</h3>

      <Question
        data={questions[current]}
        value={answers[questions[current].id]}
        onAnswer={handleAnswer}
      />

      <div className="nav">
        <button onClick={prev} disabled={current === 0}>Prev</button>
        <button onClick={next}>
          {current === questions.length - 1 ? "Submit" : "Next"}
        </button>
      </div>
    </div>
  );
}

export default Survey;