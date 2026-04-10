import React from "react";

function Question({ data, onAnswer, value }) {

  const renderOptions = () => {
    if (data.type === "rating-5") {
      return [1,2,3,4,5].map(num => (
        <button
          key={num}
          className={value === num ? "active" : ""}
          onClick={() => onAnswer(num)}
        >
          {num}
        </button>
      ));
    }

    if (data.type === "rating-10") {
      return Array.from({ length: 10 }, (_, i) => i + 1).map(num => (
        <button
          key={num}
          className={value === num ? "active" : ""}
          onClick={() => onAnswer(num)}
        >
          {num}
        </button>
      ));
    }

    if (data.type === "text") {
      return (
        <textarea
          value={value || ""}
          onChange={(e) => onAnswer(e.target.value)}
          placeholder="Type your answer..."
        />
      );
    }
  };

  return (
    <div>
      <h2>{data.question}</h2>
      <div className="options">{renderOptions()}</div>
    </div>
  );
}

export default Question;