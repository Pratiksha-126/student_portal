import { useState } from "react";
import axios from "axios";

export default function Login({ switchToSignup, onLoginSuccess }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    async function handleLogin() {
        // --- 1. SET HARDCODED ADMIN CREDENTIALS ---
        const ADMIN_EMAIL = "admin@portal.com";
        const ADMIN_PASSWORD = "admin123";

        if (!email || !password) {
            setMessage("⚠️ Please enter both email and password");
            return;
        }

        // --- 2. CHECK FOR ADMIN ACCESS FIRST ---
        if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
            setMessage("✅ Admin Login Successful");
            
            // We pass a 'role' property so App.jsx knows this is an admin
            setTimeout(() => {
                onLoginSuccess({ 
                    name: "System Admin", 
                    email: ADMIN_EMAIL, 
                    role: "admin" 
                });
            }, 1000);
            return; // Stop the function here so it doesn't call Spring Boot
        }

        // --- 3. PROCEED TO DATABASE CHECK FOR STUDENTS ---
        try {
            const response = await axios.post("http://localhost:8087/api/auth/login", {
                email: email,
                password: password
            });

            if (response.status === 200) {
                setMessage("✅ Login Successful");
                // The database response won't have a 'role: admin' property
                setTimeout(() => onLoginSuccess(response.data), 1000);
            }
        } catch (error) {
            if (error.response && error.response.status === 401) {
                setMessage("❌ Invalid Email or Password");
            } else {
                setMessage("❌ Server Error. Is Spring Boot running?");
                console.error("Login Error:", error);
            }
        }
    }

    return (
        <div className="card">
            <h2>Login</h2>
            <input 
                type="email" 
                placeholder="Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)} 
            />
            <input 
                type="password" 
                placeholder="Password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)} 
            />
            <button onClick={handleLogin}>Login</button>
            <p>{message}</p>
            <p className="switch" onClick={switchToSignup}>
                Don't have an account? <span>Sign Up</span>
            </p>
        </div>
    );
}