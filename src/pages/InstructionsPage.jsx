import React from "react";
import "./InstructionsPage.css";

export default function InstructionsPage({ onStart }) {
  return (
    <div className="instructions-wrapper animate-fade-in">
      <div className="instructions-card">
        <h2 className="instructions-title">Assessment Guidelines & Instructions</h2>
        <p className="instructions-intro">
          Please read the following instructions carefully before starting the examination.
        </p>

        <div className="instructions-content">
          <section className="section-block">
            <h3 className="section-title">⏱️ Time and Auto-Submission</h3>
            <p>
              The timer on the top-right corner of the screen shows the remaining time for the test. 
              The test duration is <strong>25 minutes</strong>. When the countdown reaches zero, your responses 
              will be <strong>submitted automatically</strong>.
            </p>
          </section>

          <section className="section-block">
            <h3 className="section-title">📍 Question Palette & Progress Tracking</h3>
            <p>
              A Question Palette is displayed on the right of the test screen. The status of each question is color-coded:
            </p>
            <div className="legend-grid">
              <div className="legend-pill white">
                <span className="color-dot bg-white"></span>
                <span className="pill-text"><strong>White</strong> — Not Visited</span>
              </div>
              <div className="legend-pill red">
                <span className="color-dot bg-red"></span>
                <span className="pill-text"><strong>Red</strong> — Not Answered</span>
              </div>
              <div className="legend-pill green">
                <span className="color-dot bg-green"></span>
                <span className="pill-text"><strong>Green</strong> — Answered</span>
              </div>
              <div className="legend-pill purple">
                <span className="color-dot bg-purple"></span>
                <span className="pill-text"><strong>Purple</strong> — Marked (Unanswered)</span>
              </div>
              <div className="legend-pill purple-green">
                <span className="color-dot bg-purple-green"></span>
                <span className="pill-text"><strong>Purple+Green</strong> — Answered & Marked</span>
              </div>
            </div>
          </section>

          <section className="section-block">
            <h3 className="section-title">🧭 Navigation & Saving Answers</h3>
            <ul>
              <li>
                Click on a question number in the Palette to navigate directly to that question. 
                <em> Note: Navigating directly does NOT save your selected answer.</em>
              </li>
              <li>
                Selecting an option saves your progress immediately for that question.
              </li>
              <li>
                Click the <strong>Mark for Review</strong> button to flag a question. Marked questions can be reviewed 
                anytime during the test duration.
              </li>
              <li>
                You can navigate forward and backward using the <strong>Previous</strong> and <strong>Next</strong> buttons.
              </li>
            </ul>
          </section>

          <div className="attention-banner">
            <span className="warning-icon">⚠️</span>
            <p className="warning-text">
              <strong>Important Notice:</strong> Only questions for which options are selected and saved, 
              or marked for review after answering, will be evaluated.
            </p>
          </div>
        </div>

        <div className="instructions-actions">
          <button 
            className="btn-start" 
            onClick={onStart}
            aria-label="Start the test assessment now"
          >
            Start Assessment
          </button>
        </div>
      </div>
    </div>
  );
}
