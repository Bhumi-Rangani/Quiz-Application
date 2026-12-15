
import { useLocation, useNavigate } from "react-router-dom";

function Result() {
    const location = useLocation();
    const navigate = useNavigate();

    const {
        category,
        difficulty,
        totalQuestions,
        correctAnswers,
        wrongAnswers,
        answersReview
    } = location.state || {};

    if (totalQuestions === undefined) {
        return (
            <div className="quiz-error">
                <h2>Result not available!</h2>
                <button className="start-btn" onClick={() => navigate("/")}>
                    Go Home
                </button>
            </div>
        );
    }

    const percentage = Math.round(
        (correctAnswers / totalQuestions) * 100
    );


    // Quiz History from localStorage
    const quizHistory = JSON.parse(
        localStorage.getItem("quizHistory") || "[]"
    );

    // Overall Best Score
    const bestScore = quizHistory.length > 0
        ? Math.max(...quizHistory.map((item) => item.percentage))
        : 0;

    // Latest 5 Attempts
    const recentAttempts = quizHistory.slice(0, 5);


    let performanceMessage = "";

    if (percentage >= 80) {
        performanceMessage = "Excellent! Outstanding Performance!";
    } else if (percentage >= 60) {
        performanceMessage = "Great Job! Keep Practicing!";
    } else if (percentage >= 40) {
        performanceMessage = "Good Effort! You Can Improve!";
    } else {
        performanceMessage = "Keep Learning! Practice Makes Perfect!";
    }

    return (
        <div className="result-page">
            <div className="result-card">

                <div className="result-icon">🏆</div>

                <h1>Quiz Completed!</h1>
                <p className="performance-message">
                    {performanceMessage}
                </p>
                <p>Great job! Here is your result.</p>

                <div className="result-score">
                    <h2>{percentage}%</h2>
                    <span>Your Score</span>
                </div>

                <div className="result-details">
                    <div>
                        <h3>{totalQuestions}</h3>
                        <p>Total Questions</p>
                    </div>

                    <div>
                        <h3>{correctAnswers}</h3>
                        <p>Correct Answers</p>
                    </div>

                    <div>
                        <h3>{wrongAnswers}</h3>
                        <p>Wrong Answers</p>
                    </div>
                </div>

                <p className="result-category">
                    Category: <strong>{category}</strong>
                    {" | "}
                    Difficulty: <strong>{difficulty}</strong>
                </p>


                {/* Best Score */}
                <div className="best-score">
                    <h2>🏅 Best Score</h2>
                    <h3>{bestScore}%</h3>
                </div>

                {/* Quiz History */}
                <div className="quiz-history">
                    <h2>📚 Quiz History</h2>

                    {recentAttempts.length === 0 ? (
                        <p>No quiz history available.</p>
                    ) : (
                        recentAttempts.map((attempt, index) => (
                            <div className="history-item" key={index}>
                                <h3>
                                    {attempt.category} - {attempt.difficulty}
                                </h3>

                                <p>
                                    Score: <strong>{attempt.percentage}%</strong>
                                </p>

                                <p>
                                    Correct: {attempt.correctAnswers} / {attempt.totalQuestions}
                                </p>

                                <p className="history-date">
                                    {attempt.date}
                                </p>
                            </div>
                        ))
                    )}
                </div>


                <div className="answer-review">
                    <h2>Answer Review</h2>

                    {answersReview?.map((item, index) => (
                        <div className="review-item" key={index}>
                            <h3>
                                Q{index + 1}. {item.question}
                            </h3>

                            <p>
                                Your Answer:{" "}
                                <strong className={item.isCorrect ? "correct" : "wrong"}>
                                    {item.selectedAnswer}
                                </strong>
                            </p>

                            {!item.isCorrect && (
                                <p>
                                    Correct Answer:
                                    <p className="review-explanation">
                                        <strong>Explanation:</strong> {item.explanation}
                                    </p>
                                    <strong className="correct">{item.correctAnswer}</strong>
                                </p>
                            )}

                            <span className={item.isCorrect ? "correct" : "wrong"}>
                                {item.isCorrect ? "✓ Correct" : "✗ Incorrect"}
                            </span>
                        </div>
                    ))}
                </div>

                <button
                    className="retake-btn"
                    onClick={() =>
                        navigate("/quiz", {
                            state: {
                                category,
                                difficulty
                            }
                        })
                    }
                >
                    ↻ Retake Quiz
                </button>

                <button
                    className="start-btn"
                    onClick={() => navigate("/")}
                >
                    Back to Home →
                </button>

            </div>
        </div>
    );
}

export default Result;
