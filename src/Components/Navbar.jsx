function Navbar() {
    return (
        <nav className="navbar">
            <div className="logo">
                <span className="logo-icon">Q</span>
                <h2>QuizMaster</h2>
            </div>

            <div className="nav-links">
                <a href="/">Home</a>
                <a href="#categories">Categories</a>
                <a href="#about">About</a>
            </div>

            <button className="theme-btn">
                ☀️ Light Mode
            </button>
        </nav>
    );
}

export default Navbar;