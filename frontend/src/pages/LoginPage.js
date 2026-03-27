import React, { useState } from "react";
import "../styles/Login.css";
import RegisterPage from "./RegisterPage";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showRegister, setShowRegister] = useState(false);

  // 🔥 LOGIN FUNCTION
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: email,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Login successful ✅");

        // store token & role
        localStorage.setItem("token", data.access_token);
        
        localStorage.setItem("role", data.role);

        window.location.reload();

        // 👉 next step we will redirect
      } else {
        alert(data.message || "Login failed ❌");
      }
    } catch (error) {
      console.error(error);
      alert("Server error ❌");
    }
  };

  return (
    <div className="login-container">

      {/* LEFT SIDE */}
      <div className="login-left">
        <h1>Track Your Work Smartly</h1>
        <p>
          Manage your daily tasks, submit timesheets, and stay productive with ease.
        </p>
      </div>

      {/* RIGHT SIDE */}
      <div className="login-right">

        {/* 🔁 Toggle between Login & Register */}
        {showRegister ? (
          <RegisterPage goToLogin={() => setShowRegister(false)} />
        ) : (
          <div className="login-card">
            <h2>Welcome Back 👋</h2>
            <p className="subtitle">Let’s get you back to work</p>

            {/* ✅ FORM CONNECTED */}
            <form onSubmit={handleLogin}>
              
              <input
                type="email"
                placeholder="Email"
                onChange={(e) => setEmail(e.target.value)}
                required
              />

              <input
                type="password"
                placeholder="Password"
                onChange={(e) => setPassword(e.target.value)}
                required
              />

              <button type="submit">Login</button>
            </form>

            <p className="register-text">
              Don’t have an account?{" "}
              <span onClick={() => setShowRegister(true)}>Register</span>
            </p>
          </div>
        )}

      </div>
    </div>
  );
}

export default LoginPage;