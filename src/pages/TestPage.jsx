import "./TestPage.css";
import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import QuestionCard from "../components/QuestionsCard/QuestionsCard";
import { QUESTIONS } from "../constants/questions";

export default function TestPage({ onFinish }) {
  // Shuffle and pick 30 questions for this test session
  const quizQuestions = useMemo(() => {
    const a = QUESTIONS.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a.slice(0, Math.min(30, a.length));
  }, []);

  const [current, setCurrent] = useState(0);
  const [responses, setResponses] = useState(() => Array(quizQuestions.length).fill(null));
  const [marked, setMarked] = useState(() => Array(quizQuestions.length).fill(false));
  const [visited, setVisited] = useState(() => {
    const arr = Array(quizQuestions.length).fill(false);
    arr[0] = true; // First question is visited initially
    return arr;
  });
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds

  // Mark current question as visited
  useEffect(() => {
    setVisited((prev) => {
      if (prev[current]) return prev;
      const updated = [...prev];
      updated[current] = true;
      return updated;
    });
  }, [current]);

  const handleOptionChange = (answer) => {
    setResponses((prev) => {
      const updated = [...prev];
      updated[current] = answer;
      return updated;
    });
  };

  const handleMark = () => {
    setMarked((prev) => {
      const updated = [...prev];
      updated[current] = !updated[current];
      return updated;
    });
  };

  const handleNext = () => {
    if (current < quizQuestions.length - 1) {
      setCurrent(current + 1);
    }
  };

  const handlePrev = () => {
    if (current > 0) {
      setCurrent(current - 1);
    }
  };

  const handleJump = (idx) => {
    setCurrent(idx);
  };

  const handleSubmit = useCallback(() => {
    let correctCount = 0;
    quizQuestions.forEach((q, idx) => {
      if (responses[idx] === q.answer) {
        correctCount++;
      }
    });
    onFinish(correctCount);
  }, [quizQuestions, responses, onFinish]);

  // Keep a stable ref for handleSubmit to prevent resetting the interval
  const handleSubmitRef = useRef(handleSubmit);
  useEffect(() => {
    handleSubmitRef.current = handleSubmit;
  }, [handleSubmit]);

  // Timer countdown
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmitRef.current();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  // Derive palette status for each question
  const getQuestionStatus = (idx) => {
    const isAnswered = responses[idx] !== null;
    const isMarked = marked[idx];
    const isVisited = visited[idx];

    if (isMarked) {
      return isAnswered ? "purple-green" : "purple";
    }
    if (isAnswered) {
      return "green";
    }
    return isVisited ? "red" : "white";
  };

  const timeWarning = timeLeft < 60; // Warn under 1 minute

  return (
    <div className="test-page-container animate-fade-in">
      {/* Top sticky test header */}
      <header className="test-header-bar">
        <div className="test-branding">
          <span className="branding-dot"></span>
          <h2>Backend Technology Assessment</h2>
        </div>
        <div
          className={`timer-badge ${timeWarning ? "warning-pulse" : ""}`}
          role="status"
          aria-live="polite"
          aria-label={`Time remaining: ${formatTime(timeLeft)}`}
        >
          <span className="timer-icon">⏱️</span>
          <span className="timer-text">{formatTime(timeLeft)}</span>
        </div>
      </header>

      {/* Main split grid */}
      <main className="test-grid">
        {/* Left main question dashboard panel */}
        <section className="question-panel-card">
          <div className="panel-header">
            <span className="progress-text">
              Question <strong>{current + 1}</strong> of {quizQuestions.length}
            </span>
            <div className="progress-bar-container">
              <div 
                className="progress-bar-fill" 
                style={{ width: `${((current + 1) / quizQuestions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          <div className="panel-content">
            <QuestionCard
              questionData={quizQuestions[current]}
              index={current}
              selectedAnswer={responses[current]}
              onSelect={handleOptionChange}
              showFeedback={false}
            />
          </div>

          <div className="panel-footer">
            <div className="footer-left">
              <button
                className={`btn-action btn-mark ${marked[current] ? "active" : ""}`}
                onClick={handleMark}
                aria-pressed={marked[current]}
                aria-label={marked[current] ? "Unmark question for review" : "Mark question for review"}
              >
                {marked[current] ? "📌 Marked for Review" : "📍 Mark for Review"}
              </button>
            </div>
            
            <div className="footer-right">
              <button
                className="btn-action btn-nav"
                onClick={handlePrev}
                disabled={current === 0}
                aria-label="Navigate to previous question"
              >
                ← Previous
              </button>
              <button
                className="btn-action btn-nav"
                onClick={handleNext}
                disabled={current === quizQuestions.length - 1}
                aria-label="Navigate to next question"
              >
                Next →
              </button>
            </div>
          </div>
        </section>

        {/* Right sidebar navigation panel */}
        <aside className="sidebar-panel-card">
          <h3 className="sidebar-title">Question Progress Palette</h3>
          
          <div className="palette-grid-box">
            {quizQuestions.map((_, idx) => {
              const status = getQuestionStatus(idx);
              const isCurrent = idx === current;
              
              return (
                <button
                  key={idx}
                  className={`palette-cell ${status} ${isCurrent ? "current" : ""}`}
                  onClick={() => handleJump(idx)}
                  aria-label={`Jump to question ${idx + 1}. Status: ${status}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Color coding legend */}
          <div className="legend-section">
            <h4 className="legend-title">Palette Legend</h4>
            <div className="legend-list">
              <div className="legend-row">
                <span className="legend-circle border-gray"></span>
                <span className="legend-label">Not Visited</span>
              </div>
              <div className="legend-row">
                <span className="legend-circle bg-red"></span>
                <span className="legend-label">Not Answered</span>
              </div>
              <div className="legend-row">
                <span className="legend-circle bg-green"></span>
                <span className="legend-label">Answered</span>
              </div>
              <div className="legend-row">
                <span className="legend-circle bg-purple"></span>
                <span className="legend-label">Marked for Review</span>
              </div>
              <div className="legend-row">
                <span className="legend-circle bg-gradient-purple-green"></span>
                <span className="legend-label">Answered & Marked</span>
              </div>
            </div>
          </div>

          <div className="sidebar-actions">
            <button
              onClick={handleSubmit}
              className="btn-submit-test"
              aria-label="Finish and submit test responses"
            >
              Submit Assessment
            </button>
          </div>
        </aside>
      </main>
    </div>
  );
}
