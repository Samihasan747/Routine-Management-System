import React from "react";
import MainLayout from "../../layouts/MainLayout";

function TeacherDashboard() {
  // Temporary routine data
  const routine = [
    {
      id: 1,
      course: "CSE101",
      room: "401",
      time: "09:00 AM - 10:00 AM",
    },
    {
      id: 2,
      course: "CSE203",
      room: "305",
      time: "11:00 AM - 12:00 PM",
    },
  ];

  const handleRequest = (course) => {
    alert(`Request sent for ${course}`);
  };

  return (
    <MainLayout
      title="Routine Management System"
      role="Teacher"
    >
      <h1>Teacher Dashboard</h1>

      <p>My Class Routine</p>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "#fff",
          marginTop: "20px",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#1976d2", color: "#fff" }}>
            <th style={styles.th}>Course</th>
            <th style={styles.th}>Room</th>
            <th style={styles.th}>Time</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>

        <tbody>
          {routine.map((item) => (
            <tr key={item.id}>
              <td style={styles.td}>{item.course}</td>
              <td style={styles.td}>{item.room}</td>
              <td style={styles.td}>{item.time}</td>

              <td style={styles.td}>
                <button
                  onClick={() => handleRequest(item.course)}
                  style={styles.button}
                >
                  Request Change
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ marginTop: "40px" }}>My Requests</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "#fff",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#4caf50", color: "#fff" }}>
            <th style={styles.th}>Course</th>
            <th style={styles.th}>Requested Change</th>
            <th style={styles.th}>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td style={styles.td}>CSE203</td>
            <td style={styles.td}>Move to 2:00 PM</td>
            <td style={styles.td}>Pending</td>
          </tr>
        </tbody>
      </table>
    </MainLayout>
  );
}

const styles = {
  th: {
    padding: "12px",
    border: "1px solid #ddd",
  },

  td: {
    padding: "12px",
    border: "1px solid #ddd",
    textAlign: "center",
  },

  button: {
    backgroundColor: "#1976d2",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default TeacherDashboard;