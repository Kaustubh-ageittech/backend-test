import "./QuestionsCard.css";

export default function QuestionCard({
  questionData,
  index,
  selectedAnswer,
  onSelect,
  showFeedback = false, // If true (e.g., in a future review screen), highlights correct/wrong. Defaults to false.
}) {
  const getOptionClass = (option) => {
    const isSelected = selectedAnswer === option;
    
    if (showFeedback) {
      if (option === questionData.answer) {
        return "option-item correct";
      }
      if (isSelected && option !== questionData.answer) {
        return "option-item wrong";
      }
    }
    
    return isSelected ? "option-item selected" : "option-item";
  };

  return (
    <div
      className="question-card"
      role="region"
      aria-label={`Question ${index + 1}`}
    >
      <div className="question-header">
        <span className="question-badge">Question {index + 1}</span>
      </div>

      <h2 className="question-text">{questionData.question}</h2>

      <fieldset className="options-fieldset">
        <legend className="sr-only">Select an answer option</legend>
        
        <div className="options-list">
          {questionData.options.map((opt, optIdx) => {
            const letter = String.fromCharCode(65 + optIdx); // A, B, C, D
            const isSelected = selectedAnswer === opt;
            
            return (
              <label key={opt} className={getOptionClass(opt)}>
                <input
                  type="radio"
                  name={`question-${index}`}
                  value={opt}
                  checked={isSelected}
                  onChange={() => onSelect(opt)}
                  aria-label={`Option ${letter}: ${opt}`}
                  className="sr-only" // Hide native radio to style custom premium options
                />
                <span className="option-indicator">{letter}</span>
                <span className="option-text">{opt}</span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </div>
  );
}
