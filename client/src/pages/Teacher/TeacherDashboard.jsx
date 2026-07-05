import React, { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import api from "../../services/api";

function TeacherDashboard() {
  const [routine, setRoutine] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [requests, setRequests] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));
  const [showForm, setShowForm] = useState(false);

  const [selectedRoutine, setSelectedRoutine] = useState(null);

  const [formData, setFormData] = useState({
    requested_day: "Sunday",
    requested_room: null,
    requested_start_time: "",
    requested_end_time: "",
    reason: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const routineRes = await api.get("/routine");
      const roomRes = await api.get("/routine/rooms");
      const requestRes = await api.get("/requests");

      setRoutine(routineRes.data);
      setRooms(roomRes.data);
      setRequests(requestRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleRequest = (item) => {
    setSelectedRoutine(item);
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);

    setSelectedRoutine(null);

    setFormData({
      requested_day: "Sunday",
      requested_room: null,
      requested_start_time: "",
      requested_end_time: "",
      reason: "",
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmitRequest = async () => {
    if (!selectedRoutine) return;

    try {
      await api.post("/requests", {
        teacher_id: 2,
        routine_id: selectedRoutine.id,
        requested_day: formData.requested_day,
        requested_room:
          formData.requested_room === ""
            ? null
            : Number(formData.requested_room),
        requested_start_time: formData.requested_start_time,
        requested_end_time: formData.requested_end_time,
        reason: formData.reason,
      });

      alert("Request submitted successfully!");

      handleCancel();
    } catch (err) {
      console.error(err);

      if (err.response) {
        alert(JSON.stringify(err.response.data));
      } else {
        alert(err.message);
      }
    }
  };

  return (
    <MainLayout title="Routine Management System" role="Teacher">
      <div style={styles.banner}>
        <div>
          <h1 style={styles.pageTitle}>Welcome, {user?.name || "Professor"}</h1>

          <p style={styles.pageSubtitle}>
            Manage your teaching schedule and routine change requests.
          </p>
        </div>

        <div style={styles.bannerBadge}>Faculty Portal</div>
      </div>

      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <div style={styles.icon}>📚</div>
          <h3>Total Classes</h3>
          <span>{routine.length}</span>
        </div>

        <div style={styles.statCard}>
          <div style={styles.icon}>🏫</div>
          <h3>Rooms</h3>
          <span>{new Set(routine.map((r) => r.room_number)).size}</span>
        </div>

        <div style={styles.statCard}>
          <div style={styles.icon}>🔄</div>
          <h3>Requests</h3>
          <span>{requests.length}</span>
        </div>

        <div style={styles.statCard}>
          <div style={styles.icon}>🟡</div>
          <h3>Pending</h3>
          <span>{requests.filter((r) => r.status === "Pending").length}</span>
        </div>
      </div>
      {showForm && (
        <div
          style={{
            background: "#ffffff",
            padding: 20,
            marginBottom: 20,
            borderRadius: 10,
            boxShadow: "0 0 10px rgba(0, 0, 0, 0.1)",
          }}
        >
          <h2>Request Routine Change</h2>

          <p>
            <strong>Course:</strong> {selectedRoutine?.course_code}
          </p>

          <select
            name="requested_day"
            value={formData.requested_day}
            onChange={handleChange}
            style={styles.input}
          >
            <option>Sunday</option>
            <option>Monday</option>
            <option>Tuesday</option>
            <option>Wednesday</option>
            <option>Thursday</option>
            <option>Friday</option>
            <option>Saturday</option>
          </select>

          <select
            name="requested_room"
            value={formData.requested_room}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="">Keep Current Room</option>

            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.room_number}
              </option>
            ))}
          </select>

          <input
            type="time"
            name="requested_start_time"
            value={formData.requested_start_time}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="time"
            name="requested_end_time"
            value={formData.requested_end_time}
            onChange={handleChange}
            style={styles.input}
          />

          <textarea
            name="reason"
            placeholder="Reason"
            value={formData.reason}
            onChange={handleChange}
            style={{
              ...styles.input,
              height: 80,
            }}
          />

          <button style={styles.requestBtn} onClick={handleSubmitRequest}>
            Submit Request
          </button>

          <button
            onClick={handleCancel}
            style={{
              ...styles.deleteBtn,
              marginLeft: 10,
            }}
          >
            Cancel
          </button>
        </div>
      )}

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
            <th style={styles.th}>Teacher</th>
            <th style={styles.th}>Room</th>
            <th style={styles.th}>Time</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>

        <tbody>
          {routine.map((item, index) => (
            <tr
              key={item.id}
              style={{
                background: index % 2 === 0 ? "#FFFFFF" : "#F8FAFC",
              }}
            >
              <td style={styles.td}>{item.course_code}</td>

              <td style={styles.td}>{item.teacher}</td>

              <td style={styles.td}>{item.room_number}</td>

              <td style={styles.td}>
                {item.day}
                <br />
                {item.start_time} - {item.end_time}
              </td>

              <td style={styles.td}>
                <button
                  onClick={() => handleRequest(item)}
                  style={styles.requestBtn}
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
          <tr style={{ backgroundColor: "#1976d2", color: "#fff" }}>
            <th style={styles.th}>Course</th>
            <th style={styles.th}>Requested Day</th>
            <th style={styles.th}>Requested Time</th>
            <th style={styles.th}>Status</th>
          </tr>
        </thead>

        <tbody>
          {requests.map((item) => (
            <tr key={item.id}>
              <td style={styles.td}>{item.course_code}</td>

              <td style={styles.td}>{item.requested_day}</td>

              <td style={styles.td}>
                {item.requested_start_time} - {item.requested_end_time}
              </td>

              <td style={styles.td}>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </MainLayout>
  );
}

const styles = {
  banner: {
    background: "linear-gradient(135deg,#0f172a 0%, #1e3a8a 55%, #2563eb 100%)",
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
  },

  pageSubtitle: {
    marginTop: 10,
    opacity: 0.85,
    fontSize: 16,
  },

  bannerBadge: {
    background: "rgba(255,255,255,.18)",
    backdropFilter: "blur(12px)",
    padding: "14px 22px",
    borderRadius: 40,
    fontWeight: 600,
    fontSize: 15,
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
    padding: 25,
    boxShadow: "0 10px 25px rgba(15,23,42,.08)",
    transition: ".3s",
    cursor: "pointer",
    border: "1px solid #eef2f7",
  },

  icon: {
    fontSize: 34,
    marginBottom: 15,
  },

  cardTitle: {
    fontSize: 15,
    color: "#64748b",
    marginBottom: 10,
  },

  cardValue: {
    fontSize: 34,
    fontWeight: "700",
    color: "#0f172a",
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: 700,
    color: "#0f172a",
    marginBottom: 18,
  },

  formCard: {
    background: "#fff",
    borderRadius: 18,
    padding: 30,
    marginBottom: 30,
    boxShadow: "0 10px 30px rgba(0,0,0,.08)",
  },

  input: {
    width: "100%",
    padding: "14px",
    marginBottom: 18,
    borderRadius: 10,
    border: "1px solid #dbe4ee",
    background: "#f8fafc",
    fontSize: 15,
    outline: "none",
    color: "#0f172a",
  },

  requestBtn: {
    background: "linear-gradient(135deg,#2563eb,#1d4ed8)",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    padding: "12px 24px",
    fontWeight: 600,
    cursor: "pointer",
    transition: ".3s",
    boxShadow: "0 8px 20px rgba(37,99,235,.35)",
  },

  deleteBtn: {
    background: "#ef4444",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    padding: "12px 24px",
    cursor: "pointer",
  },

  table: {
    width: "100%",
    borderCollapse: "separate",
    borderSpacing: "0 12px",
  },

  th: {
    background: "#0f172a",
    color: "#fff",
    padding: 18,
    fontWeight: 600,
    textAlign: "center",
  },

  td: {
    padding: 18,
    background: "#fff",
    borderTop: "1px solid #edf2f7",
    borderBottom: "1px solid #edf2f7",
    textAlign: "center",
  },

  statusPending: {
    background: "#fff7cc",
    color: "#9a6700",
    padding: "6px 14px",
    borderRadius: 30,
    fontWeight: 600,
    display: "inline-block",
  },

  statusApproved: {
    background: "#dcfce7",
    color: "#15803d",
    padding: "6px 14px",
    borderRadius: 30,
    fontWeight: 600,
    display: "inline-block",
  },

  statusRejected: {
    background: "#fee2e2",
    color: "#dc2626",
    padding: "6px 14px",
    borderRadius: 30,
    fontWeight: 600,
    display: "inline-block",
  },
};
export default TeacherDashboard;
