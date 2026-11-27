import { useState } from "react";
import "./Auth.css";

function Auth({ onLogin }) {
  const [isSignup, setIsSignup] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    let users = [];

    try {
      users = JSON.parse(localStorage.getItem("users") || "[]");
    } catch {
      users = [];
    }

    if (isSignup) {
      const name = formData.name.trim();
      const email = formData.email.trim().toLowerCase();
      const password = formData.password;

      if (!name) {
        setError("Please enter your full name.");
        return;
      }

      if (password.length < 6) {
        setError("Password must contain at least 6 characters.");
        return;
      }

      const existingUser = users.find(
        (user) => user.email?.toLowerCase() === email
      );

      if (existingUser) {
        setError("Account already exists. Please login.");
        return;
      }

      const newUser = {
        name,
        email,
        password,
      };

      users.push(newUser);
      localStorage.setItem("users", JSON.stringify(users));

      alert("Account created successfully! Please login.");

      setIsSignup(false);
      setFormData({
        name: "",
        email,
        password: "",
      });

    } else {
      const email = formData.email.trim().toLowerCase();

      const loggedInUser = users.find(
        (user) =>
          user.email?.toLowerCase() === email &&
          user.password === formData.password
      );

      if (!loggedInUser) {
        setError("Invalid email or password. Please sign up first.");
        return;
      }

      if (typeof onLogin === "function") {
        onLogin({
          name: loggedInUser.name,
          email: loggedInUser.email,
        });
      } else {
        setError("Login configuration error. Please check App.jsx.");
      }
    }
  };

  return (
    <div className="auth-page">

      <div className="auth-decoration decoration-one"></div>
      <div className="auth-decoration decoration-two"></div>

      <div className="auth-card">

        <div className="auth-logo">
          <span>✿</span> InternFinder
        </div>

        <div className="auth-icon">🎓</div>

        <h1>
          {isSignup ? "Create Account" : "Welcome Back!"}
        </h1>

        <p className="auth-subtitle">
          {isSignup
            ? "Start your career journey with us."
            : "Your dream internship is waiting for you!"}
        </p>

        {error && (
          <div className="auth-error">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit}>

          {isSignup && (
            <div className="auth-input-group">
              <label>Full Name</label>

              <input
                type="text"
                name="name"
                placeholder="Enter your full name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
          )}

          <div className="auth-input-group">
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="auth-input-group">
            <label>Password</label>

            <div className="password-wrapper">

              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleChange}
                minLength={6}
                required
              />

              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>

            </div>
          </div>

          <button className="auth-submit-btn" type="submit">
            {isSignup ? "Create Account →" : "Login →"}
          </button>

        </form>

        <div className="auth-switch">

          {isSignup
            ? "Already have an account?"
            : "Don't have an account?"}

          <button
            type="button"
            onClick={() => {
              setIsSignup(!isSignup);
              setShowPassword(false);
              setError("");

              setFormData({
                name: "",
                email: "",
                password: "",
              });
            }}
          >
            {isSignup ? "Login" : "Sign Up"}
          </button>

        </div>

        <div className="auth-footer">
          Made with 💜 for your career journey
        </div>

      </div>
    </div>
  );
}

export default Auth;