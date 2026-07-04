import React, { useState } from "react";
import { useNavigate } from "react-router-dom"; // Import useNavigate
import "./LoginSignup.css";
import user_icon from "../assets/person.png";
import email_icon from "../assets/email.png";
import password_icon from "../assets/password.png";

const LoginSignup = ({ setIsLoggedIn }) => {
  const [action, setAction] = useState("Sign Up");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const navigate = useNavigate(); // Initialize navigate function

  // Handle form input changes
  const handleNameChange = (e) => setName(e.target.value);
  const handleEmailChange = (e) => setEmail(e.target.value);
  const handlePasswordChange = (e) => setPassword(e.target.value);

  // Signup function
  const handleSignup = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, username: email, password }), // Use email as the username
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage("User created successfully!");
        setError("");
        // Set login state to true after successful signup
        setIsLoggedIn(true);
        navigate("/"); // Redirect to the Analyzer page
      } else {
        setError(data.error || "Something went wrong.");
        setSuccessMessage("");
      }
    } catch (err) {
      setError("Error connecting to the server.");
      setSuccessMessage("");
    }
  };

  // Login function
  const handleLogin = async () => {
    try {
      const response = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username: email, password }), // Login with username (email) and password
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage("Login successful!");
        setError("");
        // Set login state to true after successful login
        setIsLoggedIn(true);
        navigate("/"); // Redirect to the Analyzer page
      } else {
        setError(data.error || "Invalid username or password.");
        setSuccessMessage("");
      }
    } catch (err) {
      setError("Error connecting to the server.");
      setSuccessMessage("");
    }
  };

  // Handle form submission based on action
  const handleSubmit = (e) => {
    e.preventDefault();
    if (action === "Sign Up") {
      handleSignup();
    } else {
      handleLogin();
    }
  };

  return (
    <div className="container">
      <div className="header">
        <div className="text">{action}</div>
        <div className="underline"></div>
      </div>
      <form onSubmit={handleSubmit}>
        <div className="inputs">
          {action === "Login" ? null : (
            <div className="input">
              <img src={user_icon} alt="user icon" />
              <input
                type="text"
                placeholder="Name"
                value={name}
                onChange={handleNameChange}
                required
              />
            </div>
          )}
          <div className="input">
            <img src={email_icon} alt="email icon" />
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={handleEmailChange}
              required
            />
          </div>
          <div className="input">
            <img src={password_icon} alt="password icon" />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={handlePasswordChange}
              required
            />
          </div>
        </div>

        {action === "Login" ? (
          <div className="forgot-password">
            Forgot Password? <span>Click Here!</span>
          </div>
        ) : null}

        {error && <div className="error-message">{error}</div>}
        {successMessage && (
          <div className="success-message">{successMessage}</div>
        )}

        <div className="submit-container">
          <button
            type="submit"
            className={action === "Login" ? "submit" : "submit"}
          >
            {action === "Login" ? "Login" : "Sign Up"}
          </button>
        </div>
      </form>

      <div className="switch-action">
        <div
          className={
            action === "Login" ? "switch-action-btn gray" : "switch-action-btn"
          }
          onClick={() => setAction("Sign Up")}
        >
          Sign Up
        </div>
        <div
          className={
            action === "Sign Up"
              ? "switch-action-btn gray"
              : "switch-action-btn"
          }
          onClick={() => setAction("Login")}
        >
          Login
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
