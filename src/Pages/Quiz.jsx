import { useState, useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import questions from "../Data/questions";
import QuestionCard from "../Components/QuestionCard";

function Quiz() {

    const location = useLocation();
    const navigate = useNavigate();

    const { category, difficulty } = location.state || {};

    const quizQuestions = useMemo(() => {
        const filteredQuestions = questions.filter(
            (item) =>
                item.category === category &&
                item.difficulty === difficulty
        );

        // Questions shuffle
        const shuffledQuestions = [...filteredQuestions];

        for (let i = shuffledQuestions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [shuffledQuestions[i], shuffledQuestions[j]] = [
                shuffledQuestions[j],
                shuffledQuestions[i]
            ];
        }

        // Har question ke options shuffle
        return shuffledQuestions.map((question) => {
            const shuffledOptions = [...question.options];

            for (let i = shuffledOptions.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));

                [shuffledOptions[i], shuffledOptions[j]] = [
                    shuffledOptions[j],
                    shuffledOptions[i]
                ];
            }

            return {
                ...question,
                options: shuffledOptions
            };
        });
    }, [category, difficulty]);

    const [currentIndex, setCurrentIndex] = useState(0);

    const [answers, setAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(300);

    useEffect(() => {
        if (timeLeft <= 0) {
            submitQuiz();
            return;
        }

        const timer = setInterval(() => {
            setTimeLeft((previousTime) => previousTime - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    // Invalid quiz selection handle
    if (!category || !difficulty || quizQuestions.length === 0) {
        return (
            <div className="quiz-error">
                <h2>Quiz not available!</h2>
                <button
                    className="start-btn"
                    onClick={() => navigate("/")}
                >
                    Go Home
                </button>
            </div>
        );
    }

    const currentQuestion = quizQuestions[currentIndex];

    const selectedAnswer = answers[currentQuestion.id] || "";

    const handleAnswerSelect = (answer) => {
        setAnswers((previousAnswers) => ({
            ...previousAnswers,
            [currentQuestion.id]: answer
        }));
    };
    const submitQuiz = () => {
        const correctAnswers = quizQuestions.filter(
            (question) => answers[question.id] === question.answer
        ).length;

        const wrongAnswers = quizQuestions.length - correctAnswers;

        // Save Quiz History
        const percentage = Math.round(
            (correctAnswers / quizQuestions.length) * 100
        );

        const newAttempt = {
            category,
            difficulty,
            totalQuestions: quizQuestions.length,
            correctAnswers,
            wrongAnswers,
            percentage,
            date: new Date().toLocaleDateString("en-GB")
        };

        const previousHistory = JSON.parse(
            localStorage.getItem("quizHistory") || "[]"
        );

        localStorage.setItem(
            "quizHistory",
            JSON.stringify([newAttempt, ...previousHistory])
        );

        const answersReview = quizQuestions.map((question) => ({
            question: question.question,
            selectedAnswer: answers[question.id] || "Not Answered",
            correctAnswer: question.answer,
            explanation: question.explanation,
            isCorrect: answers[question.id] === question.answer
        }));

        navigate("/result", {
            state: {
                category,
                difficulty,
                totalQuestions: quizQuestions.length,
                correctAnswers,
                wrongAnswers,
                answersReview
            }
        });
    };

    const handleNext = () => {
        if (!answers[currentQuestion.id]) {
            alert("Please select an answer first!");
            return;
        }

        if (currentIndex < quizQuestions.length - 1) {
            setCurrentIndex((previous) => previous + 1);
        } else {
            submitQuiz();
        }
    };

    const handlePrevious = () => {
        if (currentIndex > 0) {
            setCurrentIndex((previous) => previous - 1);
        }
    };

    const progress =
        ((currentIndex + 1) / quizQuestions.length) * 100;

    return (
        <div className="quiz-page">

            <div className="quiz-header">

                <h2>QuizMaster</h2>

                <button
                    className="back-btn"
                    onClick={() => {
                        const confirmExit = window.confirm(
                            "Are you sure you want to exit the quiz?"
                        );

                        if (confirmExit) {
                            navigate("/");
                        }
                    }}
                >
                    ← Exit Quiz
                </button>

            </div>

            <div className="quiz-container">

                <div className="quiz-info">

                    <div className={`quiz-timer ${timeLeft <= 30 ? "timer-warning" : ""}`}>
                        <span>
                            ⏱ Time Left: {Math.floor(timeLeft / 60)}:
                            {String(timeLeft % 60).padStart(2, "0")}
                        </span>

                        {timeLeft <= 30 && timeLeft > 0 && (
                            <p className="timer-message">
                                Hurry up! Time is running out.
                            </p>
                        )}
                    </div>

                    <div>
                        <span>Category</span>
                        <h3>{category}</h3>
                    </div>

                    <div>
                        <span>Difficulty</span>
                        <h3>{difficulty}</h3>
                    </div>

                    <div>
                        <span>Questions</span>
                        <h3>{quizQuestions.length}</h3>
                    </div>

                </div>

                <div className="progress-info">

                    <span>
                        Question {currentIndex + 1} of {quizQuestions.length}
                    </span>

                    <span>{Math.round(progress)}% Completed</span>

                </div>

                <div className="progress-track">
                    <div
                        className="progress-fill"
                        style={{ width: `${progress}%` }}
                    ></div>
                </div>

                <QuestionCard
                    question={currentQuestion}
                    selectedAnswer={selectedAnswer}
                    onAnswerSelect={handleAnswerSelect}
                />

                <div className="quiz-navigation">

                    <button
                        className="previous-btn"
                        onClick={handlePrevious}
                        disabled={currentIndex === 0}
                    >
                        ← Previous
                    </button>

                    <button
                        className="next-btn"
                        onClick={handleNext}
                    >
                        {currentIndex === quizQuestions.length - 1
                            ? "Finish Quiz"
                            : "Next Question →"}
                    </button>

                </div>

            </div>

        </div>
    );
}

export default Quiz;
