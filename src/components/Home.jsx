// components/Home.jsx
export default function Home({ onGetStarted }) {
    return (
        <div className="home-container">
            <h1 className="portal-title">🎓 Student Portal</h1>
            <p className="portal-subtitle">
                Welcome to the central management system for student records.
            </p>
            <div className="home-buttons">
                <button className="primary-btn" onClick={onGetStarted}>
                    Get Started
                </button>
            </div>
        </div>
    );
}