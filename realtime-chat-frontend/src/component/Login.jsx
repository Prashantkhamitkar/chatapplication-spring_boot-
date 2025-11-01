import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "../store/slices/authSlice";

const Login = () => {
  const [username, setUsername] = useState("");
  const dispatch = useDispatch();
  const { user, status, error } = useSelector((state) => state.auth);

  const handleLogin = () => {
    if (username.trim()) dispatch(loginUser(username));
  };

  useEffect(() => {
    if (user) console.log("✅ Logged in:", user);
  }, [user]);

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.title}>💬 Welcome to ChatApp</h1>
        <input
          style={styles.input}
          placeholder="Enter your username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleLogin()}
        />
        {error && <div style={styles.error}>{error}</div>}
        <button style={styles.button} onClick={handleLogin} disabled={status === "loading"}>
          {status === "loading" ? "Joining..." : "Join Chat"}
        </button>
        <p style={styles.footerText}>Made By ❤️ Prashant</p>
      </div>
    </div>
  );
};

export default Login;

// 🎨 Styles
const styles = {
  wrapper: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    height: "90vh",
    background: "linear-gradient(135deg, #2563eb, #1e3a8a)",
    fontFamily: "Inter, sans-serif",padding:"20px",
  },
  card: {
    backgroundColor: "#ffffff",
    borderRadius: "16px",
    padding: "40px",
    width: "360px",
    boxShadow: "0 10px 25px rgba(0, 0, 0, 0.1)",
    textAlign: "center",
    animation: "fadeIn 0.6s ease",
    
  },
  title: {
    fontSize: "1.8rem",
    fontWeight: "700",
    color: "#111827",
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "1rem",
    color: "#6b7280",
    marginBottom: "30px",
  },
  input: {
    width: "100%",
    padding: "12px 15px",
    fontSize: "1rem",
    border: "1px solid #d1d5db",
    borderRadius: "10px",
    outline: "none",
    marginBottom: "15px",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
  },
  error: {
    color: "#dc2626",
    fontSize: "0.9rem",
    marginBottom: "10px",
  },
  button: {
    width: "100%",
    padding: "12px",
    fontSize: "1rem",
    fontWeight: "600",
    backgroundColor: "#2563eb",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    cursor: "pointer",
    transition: "background-color 0.3s ease, transform 0.2s ease",
  },
  footerText: {
    marginTop: "25px",
    fontSize: "0.8rem",
    color: "#9ca3af",
  },
};
