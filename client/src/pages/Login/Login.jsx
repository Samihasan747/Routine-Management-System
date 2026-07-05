import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../services/api";

function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", {
        email,
        password,
      });

      const user = res.data.user;

      localStorage.setItem("user", JSON.stringify(user));

      if (user.role === "admin") {
        navigate("/admin");
      } else if (user.role === "teacher") {
        navigate("/teacher");
      } else if (user.role === "student") {
        navigate("/student");
      }
    } catch (err) {
      console.error(err);

      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert("Cannot connect to server");
      }
    }
  };
  return (
    <div style={styles.container}>
      {/* Left Side */}
      <div style={styles.leftPanel}>
        <div style={styles.overlay}>
          <h1 style={styles.uniTitle}>University Routine Management System</h1>

          <p style={styles.uniSubtitle}>
            Smart Scheduling • Efficient Management • Better Education
          </p>

          <div style={styles.infoBox}>
            <h3>Features</h3>

            <ul style={styles.featureList}>
              <li>✔ View Class Routine</li>
              <li>✔ Teacher Schedule</li>
              <li>✔ Room Allocation</li>
              <li>✔ Routine Change Requests</li>
              <li>✔ Administrative Dashboard</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Right Side */}
      <div style={styles.rightPanel}>
        <div style={styles.card}>
          <h2 style={styles.title}>Login Portal</h2>

          <p style={styles.subtitle}>Sign in to continue</p>

          <form onSubmit={handleLogin}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>University Email</label>

              <input
                type="email"
                placeholder="example@university.edu"
                style={styles.input}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Password</label>

              <input
                type="password"
                placeholder="Enter password"
                style={styles.input}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Login As</label>

              <select
                style={styles.input}
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="admin">Administrator</option>
                <option value="teacher">Teacher</option>
                <option value="student">Student</option>
              </select>
            </div>

            <button type="submit" style={styles.button}>
              Login
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
const styles = {
  container: {
    display: "flex",
    width: "100%",
    minHeight: "100vh",
    margin: 0,
    padding: 0,
    fontFamily: "'Segoe UI', sans-serif",
    overflow: "hidden",
  },

  leftPanel: {
    flex: 1.3,
    background: "linear-gradient(135deg,#0F4C81,#1E3A8A,#2563EB)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "#fff",
    padding: "60px",
    position: "relative",
  },

  overlay: {
    maxWidth: "550px",
  },

  uniTitle: {
    fontSize: "48px",
    fontWeight: "700",
    lineHeight: "60px",
    marginBottom: "20px",
  },

  uniSubtitle: {
    fontSize: "20px",
    color: "#D6E4FF",
    marginBottom: "40px",
  },

  infoBox: {
    marginTop: "40px",
    background: "rgba(255,255,255,.12)",
    backdropFilter: "blur(10px)",
    padding: "25px",
    borderRadius: "18px",
    border: "1px solid rgba(255,255,255,.2)",
  },

  featureList: {
    lineHeight: "2",
    paddingLeft: "20px",
    marginTop: "15px",
    fontSize: "17px",
  },

  rightPanel: {
    flex: 1,
    background: "#F4F7FC",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    width: "430px",
    background: "rgba(255,255,255,.85)",
    backdropFilter: "blur(15px)",
    padding: "45px",
    borderRadius: "20px",
    boxShadow: "0 25px 60px rgba(0,0,0,.15)",
    border: "1px solid rgba(255,255,255,.4)",
  },

  title: {
    textAlign: "center",
    fontSize: "34px",
    color: "#1E3A8A",
    fontWeight: "700",
    marginBottom: "10px",
  },

  subtitle: {
    textAlign: "center",
    color: "#64748B",
    marginBottom: "35px",
    fontSize: "16px",
  },

  inputGroup: {
    marginBottom: "22px",
  },

  label: {
    display: "block",
    marginBottom: "8px",
    color: "#334155",
    fontWeight: "600",
  },

  input: {
    width: "100%",
    padding: "14px",
    fontSize: "15px",
    border: "1px solid #CBD5E1",
    borderRadius: "10px",
    outline: "none",
    transition: ".3s",
    boxSizing: "border-box",
    background: "#fff",
    color: "#000",
  },

  button: {
    width: "100%",
    padding: "15px",
    marginTop: "10px",
    border: "none",
    borderRadius: "10px",
    background: "linear-gradient(90deg,#2563EB,#1D4ED8)",
    color: "#fff",
    fontSize: "17px",
    fontWeight: "600",
    cursor: "pointer",
    transition: ".3s",
    boxShadow: "0 10px 25px rgba(37,99,235,.35)",
  },
};

export default Login;
