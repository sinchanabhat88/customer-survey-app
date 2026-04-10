import React, { useState } from "react";
import WelcomeScreen from "./components/WelcomeScreen";
import Survey from "./components/Survey";
import ThankYou from "./components/ThankYou";
import "./styles/styles.css";

function App() {
  const [screen, setScreen] = useState("welcome");

  return (
    <div className="app">
      {screen === "welcome" && <WelcomeScreen onStart={() => setScreen("survey")} />}
      {screen === "survey" && <Survey onComplete={() => setScreen("thankyou")} />}
      {screen === "thankyou" && <ThankYou onRestart={() => setScreen("welcome")} />}
    </div>
  );
}

export default App;