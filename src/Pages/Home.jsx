
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import CategoryCard from "../components/CategoryCard";
import DifficultySelector from "../components/DifficultySelector";
import questions from "../Data/questions";

const categories = [
    {
        id: 1,
        name: "React",
        icon: "⚛️",
        description: "Test your React knowledge.",
        questions: 20
    },
    {
        id: 2,
        name: "JavaScript",
        icon: "💛",
        description: "Challenge your JS skills.",
        questions: 20
    },
    {
        id: 3,
        name: "HTML",
        icon: "🌐",
        description: "Test your HTML basics.",
        questions: 20
    },
    {
        id: 4,
        name: "CSS",
        icon: "🎨",
        description: "Explore styling concepts.",
        questions: 20
    }
];

function Home() {

    const totalQuestions = questions.length;


    // Dashboard Statistics
    const quizHistory = JSON.parse(
        localStorage.getItem("quizHistory") || "[]"
    );

    const totalAttempts = quizHistory.length;

    const bestScore = totalAttempts > 0
        ? Math.max(...quizHistory.map((item) => item.percentage))
        : 0;

    const averageScore = totalAttempts > 0
        ? Math.round(
            quizHistory.reduce(
                (total, item) => total + item.percentage, 0
            ) / totalAttempts
        )
        : 0;

    const totalCorrectAnswers = quizHistory.reduce(
        (total, item) => total + item.correctAnswers,
        0
    );


    const navigate = useNavigate();


    const [selectedCategory, setSelectedCategory] =
        useState("");

    const [selectedDifficulty, setSelectedDifficulty] =
        useState("");

    const updatedCategories = categories.map((category) => ({
        ...category,
        questions: questions.filter(
            (question) => question.category === category.name
        ).length
    }));

    const handleStartQuiz = () => {
        if (!selectedCategory || !selectedDifficulty) {
            alert("Please select a category and difficulty!");
            return;
        }

        navigate("/quiz", {
            state: {
                category: selectedCategory,
                difficulty: selectedDifficulty
            }
        });
    };

    return (
        <div className="home-page">

            <Navbar />

            <section className="hero">

                <div className="hero-content">

                    <span className="hero-tag">
                        ✨ Test Your Knowledge
                    </span>

                    <h1>
                        Challenge Your Mind
                        <span> With QuizMaster</span>
                    </h1>

                    <p>
                        Explore interesting quizzes, test your skills
                        and improve your knowledge with every question.
                    </p>

                    <button
                        className="start-btn"
                        onClick={() =>
                            document.getElementById("categories")
                                ?.scrollIntoView({ behavior: "smooth" })
                        }
                    >
                        Start Exploring →
                    </button>

                </div>

                <div className="hero-card">
                    <div className="quiz-icon">🧠</div>

                    <h2>Ready to Play?</h2>

                    <p>Learn something new every day.</p>

                    <div className="hero-stats">
                        <div>
                            <h3>4+</h3>
                            <span>Categories</span>
                        </div>

                        <div>
                            <h3>{totalQuestions}</h3>
                            <span>Questions</span>
                        </div>

                        <div>
                            <h3>3</h3>
                            <span>Levels</span>
                        </div>
                    </div>
                </div>

            </section>


            {/* Dashboard Statistics */}
            <section className="dashboard">
                <div className="section-heading">
                    <span>YOUR PERFORMANCE</span>
                    <h2>Quiz Dashboard</h2>
                    <p>Track your progress and improve your scores.</p>
                </div>

                <div className="dashboard-grid">

                    <div className="dashboard-card">
                        <div className="dashboard-icon">📝</div>
                        <h3>{totalAttempts}</h3>
                        <p>Total Quizzes</p>
                    </div>

                    <div className="dashboard-card">
                        <div className="dashboard-icon">🏆</div>
                        <h3>{bestScore}%</h3>
                        <p>Best Score</p>
                    </div>

                    <div className="dashboard-card">
                        <div className="dashboard-icon">📊</div>
                        <h3>{averageScore}%</h3>
                        <p>Average Score</p>
                    </div>

                    <div className="dashboard-card">
                        <div className="dashboard-icon">✅</div>
                        <h3>{totalCorrectAnswers}</h3>
                        <p>Correct Answers</p>
                    </div>

                </div>
            </section>


            <section className="categories" id="categories">

                <div className="section-heading">
                    <span>EXPLORE TOPICS</span>

                    <h2>Choose Your Category</h2>

                    <p>
                        Select a topic and start testing your knowledge.
                    </p>
                </div>

                <div className="category-grid">

                    {updatedCategories.map((category) => (
                        <CategoryCard
                            key={category.id}
                            category={category}
                            selected={
                                selectedCategory === category.name
                            }
                            onSelect={setSelectedCategory}
                        />
                    ))}

                </div>

                <div className="difficulty-section">

                    <div className="section-heading">
                        <span>SELECT LEVEL</span>
                        <h2>Choose Difficulty</h2>
                        <p>
                            Select the level that matches your knowledge.
                        </p>
                    </div>

                    <DifficultySelector
                        selected={selectedDifficulty}
                        onSelect={setSelectedDifficulty}
                    />

                </div>

                <div className="quiz-start">

                    <p>
                        Selected Category:{" "}
                        <strong>
                            {selectedCategory || "Not selected"}
                        </strong>
                    </p>

                    <p>
                        Difficulty:{" "}
                        <strong>
                            {selectedDifficulty || "Not selected"}
                        </strong>
                    </p>

                    <button
                        className="start-btn"
                        onClick={handleStartQuiz}
                    >
                        Continue to Quiz →
                    </button>

                </div>

            </section>

            <section className="about" id="about">
                <h2>Learn. Practice. Improve.</h2>

                <p>
                    QuizMaster helps you test your knowledge
                    through interactive quizzes.
                </p>
            </section>

        </div>
    );
}

export default Home;
