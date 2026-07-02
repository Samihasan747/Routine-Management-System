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

  const totalCourses = new Set(
    routine.map((r) => r.course_code)
  ).size;

  const totalRooms = new Set(
    routine.map((r) => r.room_number)
  ).size;

  return (
    <MainLayout
      title="Routine Management System"
      role="Student"
    >
      {/* Header */}
      <div style={styles.header}>
        <div>
          <h1 style={styles.pageTitle}>
            Student Dashboard
          </h1>

          <p style={styles.subtitle}>
            View your class schedule and routine.
          </p>
        </div>
      </div>

      {/* Statistics */}
      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <h3>Total Classes</h3>
          <span>{routine.length}</span>
        </div>

        <div style={styles.statCard}>
          <h3>Courses</h3>
          <span>{totalCourses}</span>
        </div>

        <div style={styles.statCard}>
          <h3>Rooms</h3>
          <span>{totalRooms}</span>
        </div>
      </div>

      {/* Routine */}
      <h2 style={styles.sectionTitle}>
        Today's Routine
      </h2>

      <div style={styles.card}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr
              style={{
                background:
                  "linear-gradient(90deg,#1E3A8A,#2563EB)",
                color: "#fff",
              }}
            >
              <th style={styles.th}>Course</th>
              <th style={styles.th}>Teacher</th>
              <th style={styles.th}>Room</th>
              <th style={styles.th}>Day</th>
              <th style={styles.th}>Start</th>
              <th style={styles.th}>End</th>
            </tr>
          </thead>

          <tbody>
            {routine.map((item, index) => (
              <tr
                key={item.id}
                style={{
                  background:
                    index % 2 === 0
                      ? "#FFFFFF"
                      : "#F8FAFC",
                }}
              >
                <td style={styles.td}>
                  {item.course_code}
                </td>

                <td style={styles.td}>
                  {item.teacher}
                </td>

                <td style={styles.td}>
                  {item.room_number}
                </td>

                <td style={styles.td}>
                  {item.day}
                </td>

                <td style={styles.td}>
                  {item.start_time}
                </td>

                <td style={styles.td}>
                  {item.end_time}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </MainLayout>
  );
}
const styles = {
  header: {
    background:
      "linear-gradient(135deg,#0f172a 0%, #1e3a8a 55%, #2563eb 100%)",
    color: "#fff",
    borderRadius: 20,
    padding: "35px 40px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 30,
    boxShadow: "0 15px 35px rgba(30,64,175,.25)",
  },

  pageTitle: {
    margin: 0,
    fontSize: 34,
    fontWeight: "700",
    letterSpacing: ".5px",
    color: "#fff",
  },

  subtitle: {
    marginTop: 10,
    fontSize: 16,
    color: "rgba(255,255,255,.85)",
  },

  statsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
    gap: 20,
    marginBottom: 35,
  },

  statCard: {
    background: "#fff",
    borderRadius: 18,
    padding: "28px",
    textAlign: "center",
    border: "1px solid #e2e8f0",
    boxShadow: "0 10px 25px rgba(15,23,42,.08)",
    transition: ".3s ease",
    cursor: "pointer",
  },

  icon: {
    fontSize: 36,
    marginBottom: 15,
  },

  cardTitle: {
    fontSize: 15,
    color: "#64748b",
    marginBottom: 10,
    fontWeight: 500,
  },

  cardValue: {
    fontSize: 34,
    fontWeight: "700",
    color: "#0f172a",
  },

  sectionTitle: {
    fontSize: 25,
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: 18,
  },

  card: {
    background: "#fff",
    borderRadius: 18,
    padding: 25,
    border: "1px solid #e2e8f0",
    boxShadow: "0 10px 30px rgba(15,23,42,.08)",
    overflowX: "auto",
  },

  table: {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: "0 12px",
  },

  th: {
    background: "#0f172a",
    color: "#fff",
    padding: "18px",
    fontWeight: 600,
    fontSize: 15,
    textAlign: "center",
  },

  td: {
    background: "#fff",
    padding: "18px",
    textAlign: "center",
    borderTop: "1px solid #edf2f7",
    borderBottom: "1px solid #edf2f7",
    color: "#334155",
    fontSize: 15,
  },

  badge: {
    display: "inline-block",
    background: "#dbeafe",
    color: "#1d4ed8",
    padding: "6px 14px",
    borderRadius: 30,
    fontWeight: 600,
    fontSize: 13,
  },

  dayBadge: {
    display: "inline-block",
    background: "#ecfdf5",
    color: "#047857",
    padding: "6px 14px",
    borderRadius: 30,
    fontWeight: 600,
    fontSize: 13,
  },

  timeBadge: {
    display: "inline-block",
    background: "#f8fafc",
    color: "#0f172a",
    border: "1px solid #e2e8f0",
    padding: "6px 12px",
    borderRadius: 8,
    fontWeight: 500,
    fontSize: 13,
  },
};

export default StudentDashboard;