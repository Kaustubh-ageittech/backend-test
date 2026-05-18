import "./App.css";
import { useState } from "react";
import CandidateForm from "./components/CandidateForm/CandidateForm";
import TestWithInstructions from "./pages/TestWithInstructions";
import ResultPage from "./components/ResultPage/ResultPage";
import ErrorBoundary from "./components/ErrorBoundary/ErrorBoundary";
import { QUESTIONS } from "./constants/questions";

function App() {
  const [step, setStep] = useState("form");
  const [user, setUser] = useState(null);
  const [score, setScore] = useState(0);

  const startTest = (data) => {
    setUser(data);
    setStep("test");
  };

  const finishTest = (finalScore) => {
    setScore(finalScore);
    setStep("result");
  };

  return (
    <ErrorBoundary>
      <div className="App">
        {step === "form" && <CandidateForm onStart={startTest} />}
        {step === "test" && <TestWithInstructions onFinish={finishTest} />}
        {step === "result" && (
          <ResultPage
            user={user}
            totalQuestions={QUESTIONS.length}
            score={score}
          />
        )}
      </div>
    </ErrorBoundary>
  );
}

export default App;
