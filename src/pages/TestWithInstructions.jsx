import React, { useState } from "react";
import InstructionsPage from "../pages/InstructionsPage";
import TestPage from "../pages/TestPage";

export default function TestWithInstructions({ onFinish }) {
  const [step, setStep] = useState("instructions");

  const handleStart = () => setStep("test");

  return (
    <>
      {step === "instructions" && <InstructionsPage onStart={handleStart} />}
      {step === "test" && <TestPage onFinish={onFinish} />}
    </>
  );
}
