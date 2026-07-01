import React from "react";

function Navbar({ title, role }) {
  return (
    <nav
      style={{
        backgroundColor: "#1976d2",
        color: "white",
        padding: "15px 30px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2>{title}</h2>

      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <span>
          <strong>Role:</strong> {role}
        </span>

        <button
          style={{
            backgroundColor: "#ffffff",
            color: "#1976d2",
            border: "none",
            padding: "8px 15px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
          onClick={() => {
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;
