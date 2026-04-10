import React, { useEffect } from "react";

function ThankYou({ onRestart }) {

  useEffect(() => {
    setTimeout(() => {
      onRestart();
    }, 5000);
  }, [onRestart]);

  return (
    <div className="card">
      <h1>🎉 Thank You!</h1>
      <p>Your feedback helps us improve.</p>
    </div>
  );
}

export default ThankYou;