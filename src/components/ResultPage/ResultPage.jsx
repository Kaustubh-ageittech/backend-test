import "./ResultPage.css";

export default function ResultPage({ user, score, totalQuestions }) {
  const percentage = Math.round((score / totalQuestions) * 100);

  const getGrade = () => {
    if (percentage >= 90) return "A";
    if (percentage >= 80) return "B";
    if (percentage >= 70) return "C";
    if (percentage >= 60) return "D";
    return "F";
  };

  const getStatus = () => {
    if (percentage >= 70) return "Passed";
    return "Failed";
  };

  const isPassed = percentage >= 70;

  return (
    <div className="results-wrapper animate-fade-in">
      <div className="results-card">
        {/* Status Header */}
        <div className={`results-header ${isPassed ? "passed" : "failed"}`}>
          <div className="status-badge">
            <span className="status-icon">{isPassed ? "🏆" : "⚠️"}</span>
            <span className="status-text">{getStatus()}</span>
          </div>
          <h1 className="results-title">Assessment Completed</h1>
          <p className="results-subtitle">Thank you for completing the backend evaluation test.</p>
        </div>

        {/* Dynamic score dashboard grid */}
        <div className="results-dashboard">
          
          {/* Left score details */}
          <div className="score-circle-panel">
            <div className={`score-ring ${isPassed ? "border-pass" : "border-fail"}`}>
              <span className="ring-number">{score}</span>
              <span className="ring-divider">out of</span>
              <span className="ring-total">{totalQuestions}</span>
            </div>
            
            <div className="score-stats">
              <div className="stat-pill">
                <span className="stat-value">{percentage}%</span>
                <span className="stat-label">Success Rate</span>
              </div>
              <div className="stat-pill">
                <span className="stat-value">{getGrade()}</span>
                <span className="stat-label">Letter Grade</span>
              </div>
            </div>
          </div>

          {/* Right details */}
          <div className="candidate-details-panel">
            <h3 className="panel-title">Candidate Details</h3>
            <div className="details-list">
              <div className="details-item">
                <span className="details-label">Name</span>
                <span className="details-value">{user?.name || "N/A"}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Email Address</span>
                <span className="details-value">{user?.email || "N/A"}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Date of Birth</span>
                <span className="details-value">{user?.dob || "N/A"}</span>
              </div>
              <div className="details-item">
                <span className="details-label">Contact Number</span>
                <span className="details-value">{user?.contact || "Not Provided"}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Score Feedback card */}
        <div className={`feedback-banner ${isPassed ? "bg-pass" : "bg-fail"}`}>
          <h4 className="feedback-heading">
            {isPassed ? "✨ Outstanding Achievement!" : "📚 Keep Learning & Growing!"}
          </h4>
          <p className="feedback-text">
            {percentage >= 90 && (
              "Excellent job! You have demonstrated exceptional knowledge of backend core technologies, database operations, security frameworks, and API structures."
            )}
            {percentage >= 70 && percentage < 90 && (
              "Great work! You have shown a solid understanding of fundamental backend concepts, Node.js development, and standard database integrations."
            )}
            {percentage < 70 && (
              "Don't worry! Everyone starts somewhere. We recommend reviewing database management system queries, Node.js event loops, and RESTful API best practices to prepare for next steps."
            )}
          </p>
        </div>

        {/* Footer Actions */}
        <div className="results-actions">
          <button 
            onClick={() => window.location.reload()} 
            className="btn-restart"
            aria-label="Restart test flow and take assessment again"
          >
            Restart Assessment
          </button>
        </div>
      </div>
    </div>
  );
}
