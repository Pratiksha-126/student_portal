import { useState } from "react";
import "../App.css"; // CSS import

export default function Login({ onSwitch }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    function handleSubmit(e) {
        e.preventDefault();

        // Get users from localStorage
        const users = JSON.parse(localStorage.getItem("users")) || [];

        // Check if a user exists with matching email and password
        const user = users.find(
            (u) => u.email === email && u.password === password
        );

        if (user) {
            console.log("Login Successful:", user);
            alert(`Welcome back, ${user.name}!`);
            // Clear form
            setEmail("");
            setPassword("");
        } else {
            console.log("Login Failed");
            alert("Invalid email or password!");
        }
    }

    return (
        <div className="form-container">
            <h2>Login</h2>
            <form onSubmit={handleSubmit}>
                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Enter Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit">Login</button>
            </form>
            <p>
                Don't have an account?{" "}
                <span style={{ color: "blue", cursor: "pointer" }} onClick={onSwitch}>
                    Signup
                </span>
            </p>
        </div>
    );
}