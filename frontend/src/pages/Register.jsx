import React, { useState } from "react";
import api from "../api";

export default function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      const res = await api.post("/api/auth/register", { username, password });
      setSuccess("Registration successful! You can now log in.");
      setUsername("");
      setPassword("");
      setConfirmPassword("");
    } catch (err) {
      setError(err.response?.data?.detail || "Registration failed");
    }
  };

  const styles = {
    container: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      padding: "20px"
    },
    formWrapper: {
      backgroundColor: "#ffffff",
      boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
      borderRadius: "12px",
      padding: "48px 40px",
      width: "100%",
      maxWidth: "420px"
    },
    heading: {
      fontSize: "28px",
      fontWeight: "700",
      marginBottom: "8px",
      textAlign: "center",
      color: "#1a202c"
    },
    subheading: {
      fontSize: "14px",
      color: "#718096",
      textAlign: "center",
      marginBottom: "32px"
    },
    error: {
      backgroundColor: "#fed7d7",
      color: "#c53030",
      padding: "12px 16px",
      borderRadius: "6px",
      marginBottom: "20px",
      fontSize: "14px",
      border: "1px solid #fc8181"
    },
    success: {
      backgroundColor: "#c6f6d5",
      color: "#2f855a",
      padding: "12px 16px",
      borderRadius: "6px",
      marginBottom: "20px",
      fontSize: "14px",
      border: "1px solid #9ae6b4"
    },
    label: {
      display: "block",
      marginBottom: "8px",
      fontSize: "14px",
      fontWeight: "600",
      color: "#2d3748"
    },
    input: {
      border: "1px solid #e2e8f0",
      width: "100%",
      padding: "12px 16px",
      marginBottom: "20px",
      borderRadius: "8px",
      fontSize: "15px",
      transition: "all 0.3s ease",
      outline: "none",
      backgroundColor: "#f7fafc"
    },
    button: {
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      color: "#ffffff",
      width: "100%",
      padding: "14px",
      borderRadius: "8px",
      border: "none",
      fontSize: "16px",
      fontWeight: "600",
      cursor: "pointer",
      transition: "transform 0.2s ease, box-shadow 0.2s ease",
      marginTop: "8px"
    },
    divider: {
      display: "flex",
      alignItems: "center",
      margin: "24px 0",
      color: "#a0aec0",
      fontSize: "13px"
    },
    dividerLine: {
      flex: 1,
      height: "1px",
      backgroundColor: "#e2e8f0"
    },
    dividerText: {
      padding: "0 12px"
    },
    loginLink: {
      textAlign: "center",
      fontSize: "14px",
      color: "#718096"
    },
    link: {
      color: "#667eea",
      fontWeight: "600",
      textDecoration: "none",
      cursor: "pointer"
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.formWrapper}>
        <h2 style={styles.heading}>Create Account</h2>
        <p style={styles.subheading}>Sign up to get started</p>
        
        {error && <div style={styles.error}>{error}</div>}
        {success && <div style={styles.success}>{success}</div>}
        
        <div>
          <label style={styles.label}>Username</label>
          <input
            style={styles.input}
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#e2e8f0"}
            required
          />
          
          <label style={styles.label}>Password</label>
          <input
            type="password"
            style={styles.input}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#e2e8f0"}
            required
          />

          <label style={styles.label}>Confirm Password</label>
          <input
            type="password"
            style={styles.input}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onFocus={(e) => e.target.style.borderColor = "#667eea"}
            onBlur={(e) => e.target.style.borderColor = "#e2e8f0"}
            required
          />
          
          <button 
            type="button"
            onClick={handleRegister}
            style={styles.button}
            onMouseOver={(e) => {
              e.target.style.transform = "translateY(-2px)";
              e.target.style.boxShadow = "0 8px 20px rgba(102, 126, 234, 0.4)";
            }}
            onMouseOut={(e) => {
              e.target.style.transform = "translateY(0)";
              e.target.style.boxShadow = "none";
            }}
          >
            Create Account
          </button>
        </div>

        <div style={styles.divider}>
          <div style={styles.dividerLine}></div>
          <span style={styles.dividerText}>OR</span>
          <div style={styles.dividerLine}></div>
        </div>

        <div style={styles.loginLink}>
          Already have an account?{" "}
          <a 
            href="/login" 
            style={styles.link}
            onMouseOver={(e) => e.target.style.textDecoration = "underline"}
            onMouseOut={(e) => e.target.style.textDecoration = "none"}
          >
            Login here
          </a>
        </div>
      </div>
    </div>
  );
}