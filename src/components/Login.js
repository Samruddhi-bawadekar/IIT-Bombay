// src/components/Login.js
import React, { useState } from "react";
import "./Login.css";
import { useNavigate } from "react-router-dom";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { auth } from "./firebase"; // ✅ make sure firebase.js exports "auth"

const Login = () => {
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  // Email validation
  const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  // Password validation
  const validatePassword = (password) =>
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(password);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateEmail(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (!validatePassword(password)) {
      setError(
        "Password must be at least 8 characters, include uppercase, lowercase, number, and special character."
      );
      return;
    }

    if (!isLogin && password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError(""); // clear error

    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        navigate("/dashboard");
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
        alert("Signup successful! Now login with your credentials.");
        setIsLogin(true);
      }
    } catch (err) {
      setError(err.code || err.message); // cleaner Firebase error
    }
  };

  return (
    <div className="login-container">
      <h1 className="title">Smart Academic Resource Organizer</h1>
      <div className="login-box">
        <h2 className="form-title">{isLogin ? "Login Form" : "Signup Form"}</h2>

        {/* Tabs */}
        <div className="tab-buttons">
          <button
            type="button"
            className={isLogin ? "active" : ""}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button
            type="button"
            className={!isLogin ? "active" : ""}
            onClick={() => setIsLogin(false)}
          >
            Signup
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <input type="text" placeholder="Full Name" required />
          )}

          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {!isLogin && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          )}

          {isLogin && <a href="/" className="forgot">Forgot password?</a>}

          <button type="submit" className="login-btn">
            {isLogin ? "Login" : "Signup"}
          </button>
        </form>

        {/* Error Messages */}
        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

        {/* Bottom text */}
        <p className="signup-text">
          {isLogin ? (
            <>
              Not a member?{" "}
              <button
                type="button"
                onClick={() => setIsLogin(false)}
                className="link-btn"
              >
                Signup now
              </button>
            </>
          ) : (
            <>
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => setIsLogin(true)}
                className="link-btn"
              >
                Login here
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default Login;
