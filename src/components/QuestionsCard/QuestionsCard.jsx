import "./QuestionsCard.css";

export default function QuestionCard({
  questionData,
  index,
  selectedAnswer,
  onSelect,
}) {
  const getOptionClass = (option) => {
    if (!selectedAnswer) return "option";

    if (option === questionData.answer) {
      return "option correct";
    }

    if (option === selectedAnswer) {
      return "option wrong";
    }

    return "option";
  };

  return (
    <div className="question-card">
      <h3 className="question-number">Question {index + 1}</h3>

      <h2 className="question-text">{questionData.question}</h2>

      <div className="options">
        {questionData.options.map((opt) => (
          <label key={opt} className={getOptionClass(opt)}>
            <input
              type="radio"
              name={`question-${index}`}
              value={opt}
              checked={selectedAnswer === opt}
              onChange={() => onSelect(opt)}
            />

            {opt}
          </label>
        ))}
      </div>
    </div>
  );
}
