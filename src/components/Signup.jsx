import { useState } from "react";
import axios from "axios"; // 1. Import axios

export default function Signup({ switchToLogin }) {
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [message, setMessage] = useState("");

    const updateField = (key, value) => {
        setForm({ ...form, [key]: value });
    };

    // 2. Make this function async
    async function handleSignup() {
        const { name, email, password, confirmPassword } = form;
        
        if (!name || !email || !password || !confirmPassword) {
            setMessage("⚠️ All fields required");
            return;
        }
        if (password !== confirmPassword) {
            setMessage("⚠️ Passwords do not match");
            return;
        }

        try {
            // 3. Send data to Spring Boot
            const response = await axios.post("http://localhost:8087/api/auth/signup", {
                name: name,
                email: email,
                password: password
            });

            if (response.status === 200 || response.status === 201) {
                setMessage("✅ Signup successful! Redirecting to login...");
                setTimeout(() => switchToLogin(), 2000); // Switch to login after 2 seconds
            }
        } catch (error) {
            setMessage("❌ Signup failed: " + (error.response?.data || "Server Error"));
        }
    }

    return (
        <div className="card">
            <h2>Sign Up</h2>
            <input type="text" placeholder="Full Name" onChange={(e) => updateField("name", e.target.value)} />
            <input type="email" placeholder="Email" onChange={(e) => updateField("email", e.target.value)} />
            <input type="password" placeholder="Password" onChange={(e) => updateField("password", e.target.value)} />
            <input type="password" placeholder="Confirm Password" onChange={(e) => updateField("confirmPassword", e.target.value)} />
            <button onClick={handleSignup}>Sign Up</button>
            <p>{message}</p>
            <p className="switch" onClick={switchToLogin}>Already have an account? <span>Login</span></p>
        </div>
    );
}