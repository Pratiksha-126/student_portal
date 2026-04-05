// components/Navbar.jsx
export default function Navbar({ view, setView }) {
    return (
        <nav className="navbar">
            <div className="nav-logo" onClick={() => setView("home")}>
                🎓 Student Portal
            </div>
            <ul className="nav-links">
                <li onClick={() => setView("home")} className={view === "home" ? "active" : ""}>Home</li>
                {view !== "dashboard" ? (
                    <>
                        <li onClick={() => setView("login")} className={view === "login" ? "active" : ""}>Login</li>
                        <li onClick={() => setView("signup")} className={view === "signup" ? "active" : ""}>Sign Up</li>
                    </>
                ) : (
                    <li onClick={() => setView("login")} className="nav-logout">Logout</li>
                )}
            </ul>
        </nav>
    );
}