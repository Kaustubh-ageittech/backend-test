import "./ResultPage.css";

export default function ResultPage({ user, score, totalQuestions }) {
  
  return (
    <div className="result-container">
      <h1>Test Completed</h1>
      <p>
        <strong>Name:</strong> {user?.name}
      </p>
      <p>
        <strong>Score:</strong> {score}
        <span> Out of {totalQuestions}</span>
      </p>
    </div>
  );
}
