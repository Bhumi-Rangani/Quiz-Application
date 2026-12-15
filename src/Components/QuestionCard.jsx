
function QuestionCard({
    question,
    selectedAnswer,
    onAnswerSelect
}) {
    return (
        <div className="question-card">

            <h2>{question.question}</h2>

            <div className="options-list">

                {question.options.map((option, index) => (
                    <button
                        key={index}
                        className={`option-btn ${selectedAnswer === option ? "selected" : ""
                            }`}
                        onClick={() => onAnswerSelect(option)}
                        aria-pressed={selectedAnswer === option}
                    >
                        <span className="option-letter">
                            {String.fromCharCode(65 + index)}
                        </span>

                        <span>{option}</span>
                    </button>
                ))}

            </div>

        </div>
    );
}

export default QuestionCard;
