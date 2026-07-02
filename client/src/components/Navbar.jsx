import React from "react";

function Navbar({ title, role }) {
  return (
    <nav style={styles.navbar}>
      {/* Left Side */}
      <div style={styles.left}>
        <div style={styles.logo}>
          🎓
        </div>

        <div>
          <h2 style={styles.title}>{title}</h2>

          <p style={styles.subtitle}>
            University Routine Management System
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div style={styles.right}>
        <div style={styles.roleBadge}>
          {role}
        </div>

        <button
          style={styles.logoutBtn}
          onClick={() => (window.location.href = "/")}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

const styles = {
  navbar: {
    height: "80px",
    background:
      "linear-gradient(90deg,#1E3A8A,#2563EB)",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 35px",
    color: "#fff",
    boxShadow: "0 5px 20px rgba(0,0,0,.12)",
    borderBottom: "1px solid rgba(255,255,255,.15)",
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: "18px",
  },

  logo: {
    width: "50px",
    height: "50px",
    borderRadius: "50%",
    background: "rgba(255,255,255,.18)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontSize: "26px",
    border: "1px solid rgba(255,255,255,.3)",
  },

  title: {
    margin: 0,
    fontSize: "24px",
    fontWeight: "700",
  },

  subtitle: {
    margin: "4px 0 0",
    fontSize: "13px",
    color: "#DBEAFE",
  },

  right: {
    display: "flex",
    alignItems: "center",
    gap: "20px",
  },

  roleBadge: {
    padding: "8px 18px",
    borderRadius: "30px",
    background: "rgba(255,255,255,.15)",
    border: "1px solid rgba(255,255,255,.25)",
    backdropFilter: "blur(10px)",
    fontWeight: "600",
    textTransform: "capitalize",
    letterSpacing: "0.5px",
  },

  logoutBtn: {
    padding: "10px 22px",
    border: "none",
    borderRadius: "10px",
    background: "#fff",
    color: "#1E3A8A",
    fontWeight: "600",
    cursor: "pointer",
    transition: "0.3s",
    boxShadow: "0 5px 15px rgba(0,0,0,.15)",
  },
};

export default Navbar;