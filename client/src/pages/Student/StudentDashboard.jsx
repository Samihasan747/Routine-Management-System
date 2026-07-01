import React, { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import api from "../../services/api";

function StudentDashboard() {
  const [routine, setRoutine] = useState([]);

  useEffect(() => {
    fetchRoutine();
  }, []);

  const fetchRoutine = async () => {
    try {
      const res = await api.get("/routine");
      setRoutine(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <MainLayout
      title="Routine Management System"
      role="Student"
    >
      <h1>Student Dashboard</h1>

      <h3>Today's Routine</h3>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "#fff",
        }}
      >
        <thead>
          <tr style={{ background: "#1976d2", color: "white" }}>
            <th style={styles.th}>Course</th>
            <th style={styles.th}>Teacher</th>
            <th style={styles.th}>Room</th>
            <th style={styles.th}>Day</th>
            <th style={styles.th}>Start</th>
            <th style={styles.th}>End</th>
          </tr>
        </thead>

        <tbody>
          {routine.map((item) => (
            <tr key={item.id}>
              <td style={styles.td}>{item.course_code}</td>
              <td style={styles.td}>{item.teacher}</td>
              <td style={styles.td}>{item.room_number}</td>
              <td style={styles.td}>{item.day}</td>
              <td style={styles.td}>{item.start_time}</td>
              <td style={styles.td}>{item.end_time}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </MainLayout>
  );
}

const styles = {
  th: {
    border: "1px solid #ddd",
    padding: "12px",
  },

  td: {
    border: "1px solid #ddd",
    padding: "12px",
    textAlign: "center",
  },
};

export default StudentDashboard;