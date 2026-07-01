import React from "react";
import Navbar from "../components/Navbar";

function MainLayout({ title, role, children }) {
  return (
    <div>
      <Navbar title={title} role={role} />

      <div
        style={{
          padding: "30px",
          backgroundColor: "#f5f5f5",
          minHeight: "100vh",
        }}
      >
        {children}
      </div>
    </div>
  );
}

export default MainLayout;