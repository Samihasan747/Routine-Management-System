import React, { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import api from "../../services/api";

function TeacherDashboard() {
  const [routine, setRoutine] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [showForm, setShowForm] = useState(false);

  const [selectedRoutine, setSelectedRoutine] = useState(null);

  const [formData, setFormData] = useState({
    requested_day: "Sunday",
    requested_room: "",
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

      setRoutine(routineRes.data);
      setRooms(roomRes.data);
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
      requested_room: "",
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
        teacher_id: 2, // Temporary until login is implemented
        routine_id: selectedRoutine.id,
        requested_day: formData.requested_day,
        requested_room: formData.requested_room,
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
      <h1>Teacher Dashboard</h1>

      <p>My Class Routine</p>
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
          {routine.map((item) => (
            <tr key={item.id}>
              <td style={styles.td}>{item.course}</td>
              <td style={styles.td}>{item.room}</td>
              <td style={styles.td}>{item.time}</td>
              <td style={styles.td}>{item.time}</td>
              <td style={styles.td}>
                <button
                  onClick={() => handleRequest(item)}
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
          {routine.map((item) => (  
            <tr key={item.id}>
              <td style={styles.td}>{item.course_code}</td>

              <td style={styles.td}>{item.teacher}</td>

              <td style={styles.td}>{item.room_number}</td>

              <td style={styles.td}>
                {item.start_time} - {item.end_time}
              </td>

              {/* NEW BUTTON COLUMN */}
              <td style={styles.td}>
                <button
                  style={styles.requestBtn}
                  onClick={() => handleRequest(item)}
                >
                  Request Change
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </MainLayout>
  );
}

const styles = {
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
    border: "1px solid #ccc",
    borderRadius: "5px",
    color: "#000",
    background: "#fff",
  },

  requestBtn: {
    backgroundColor: "#1976d2",
    color: "#fff",
    border: "none",
    padding: "10px 18px",
    borderRadius: "5px",
    cursor: "pointer",
  },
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
