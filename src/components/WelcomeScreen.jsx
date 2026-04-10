import React from "react";

function WelcomeScreen({ onStart }) {
  return (
    <div className="card">
      <h1>🛍 Customer Survey</h1>
      <p>We value your feedback</p>
      <button className="btn" onClick={onStart}>
        Start Survey
      </button>
    </div>
  );
}

export default WelcomeScreen;