import React, { useEffect, useState } from "react";
import MainLayout from "../../layouts/MainLayout";
import api from "../../services/api";

function AdminDashboard() {
  const [routine, setRoutine] = useState([]);
  const [requests, setRequests] = useState([]);

  const [courses, setCourses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [rooms, setRooms] = useState([]);

  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    course_id: "",
    teacher_id: "",
    room_id: "",
    day: "Sunday",
    start_time: "",
    end_time: "",
  });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [routineRes, courseRes, teacherRes, roomRes, requestRes] =
        await Promise.all([
          api.get("/routine"),
          api.get("/routine/courses"),
          api.get("/routine/teachers"),
          api.get("/routine/rooms"),
          api.get("/requests"),
        ]);

      setRoutine(routineRes.data);
      setCourses(courseRes.data);
      setTeachers(teacherRes.data);
      setRooms(roomRes.data);
      setRequests(requestRes.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleAdd = () => {
    setShowForm(true);
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);

    setFormData({
      course_id: "",
      teacher_id: "",
      room_id: "",
      day: "Sunday",
      start_time: "",
      end_time: "",
    });
  };
  const handleSave = async () => {
    try {
      if (editingId) {
        await api.put(`/routine/${editingId}`, formData);

        alert("Routine Updated Successfully!");
      } else {
        await api.post("/routine", formData);

        alert("Routine Added Successfully!");
      }

      setShowForm(false);
      setEditingId(null);

      setFormData({
        course_id: "",
        teacher_id: "",
        room_id: "",
        day: "Sunday",
        start_time: "",
        end_time: "",
      });

      loadData();
    } catch (err) {
      console.error(err);
      alert("Operation Failed.");
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);

    // Find the selected course, teacher, and room IDs
    const selectedCourse = courses.find(
      (c) => c.course_code === item.course_code,
    );

    const selectedTeacher = teachers.find((t) => t.name === item.teacher);

    const selectedRoom = rooms.find((r) => r.room_number === item.room_number);

    setFormData({
      course_id: selectedCourse ? selectedCourse.id : "",
      teacher_id: selectedTeacher ? selectedTeacher.id : "",
      room_id: selectedRoom ? selectedRoom.id : "",
      day: item.day,
      start_time: item.start_time.substring(0, 5),
      end_time: item.end_time.substring(0, 5),
    });

    setShowForm(true);
  };

  const handleDelete = async (item) => {
    const confirmDelete = window.confirm(`Delete ${item.course_code}?`);

    if (!confirmDelete) return;

    try {
      await api.delete(`/routine/${item.id}`);

      alert("Routine Deleted!");

      loadData();
    } catch (err) {
      console.error(err);
      alert("Delete failed.");
    }
  };
  const handleApprove = async (request) => {
    try {
      await api.put(`/requests/${request.id}/approve`);

      alert("Request Approved!");

      loadData();
    } catch (err) {
      console.error(err);
      alert("Approval failed.");
    }
  };

  const handleReject = async (request) => {
    try {
      await api.put(`/requests/${request.id}/reject`);

      alert("Request Rejected!");

      loadData();
    } catch (err) {
      console.error(err);
      alert("Reject failed.");
    }
  };

  return (
    <MainLayout title="Routine Management System" role="Admin">
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 30,
        }}
      >
        <div>
          <h1
            style={{
              margin: 0,
              color: "#1E3A8A",
              fontSize: 36,
              fontWeight: 700,
            }}
          >
            Admin Dashboard
          </h1>

          <p
            style={{
              color: "#64748B",
              marginTop: 6,
            }}
          >
            University Routine Management System
          </p>
        </div>

      <button
        onClick={handleAdd}
        style={{
          marginBottom: "20px",
          padding: "10px 18px",
          backgroundColor: "#1976d2",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
        >
        + Add Routine
      </button>
        </div>
      {showForm && (
        <div
          style={{
            background: "#fff",
            padding: 20,
            marginBottom: 25,
            borderRadius: 10,
            boxShadow: "0 0 10px rgba(0,0,0,.1)",
          }}
        >
          <h3>Add Routine</h3>

          <select
            name="course_id"
            value={formData.course_id}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="">Select Course</option>

            {courses.map((course) => (
              <option key={course.id} value={course.id}>
                {course.course_code}
              </option>
            ))}
          </select>

          <select
            name="teacher_id"
            value={formData.teacher_id}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="">Select Teacher</option>

            {teachers.map((teacher) => (
              <option key={teacher.id} value={teacher.id}>
                {teacher.name}
              </option>
            ))}
          </select>

          <select
            name="room_id"
            value={formData.room_id}
            onChange={handleChange}
            style={styles.input}
          >
            <option value="">Select Room</option>

            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.room_number}
              </option>
            ))}
          </select>

          <select
            name="day"
            value={formData.day}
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

          <input
            type="time"
            name="start_time"
            value={formData.start_time}
            onChange={handleChange}
            style={styles.input}
          />

          <input
            type="time"
            name="end_time"
            value={formData.end_time}
            onChange={handleChange}
            style={styles.input}
          />

          <div style={{ marginTop: 15 }}>
            <button style={styles.approveBtn} onClick={handleSave}>
              {editingId ? "Update Routine" : "Save Routine"}
            </button>

            <button
              style={{
                ...styles.deleteBtn,
                marginLeft: 10,
              }}
              onClick={handleCancel}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <h2 style={styles.sectionTitle}>Current Routine</h2>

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
        <th style={styles.th}>Time</th>
        <th style={styles.th}>Actions</th>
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
              style={styles.editBtn}
              onClick={() => handleEdit(item)}
            >
              Edit
            </button>

            <button
              style={styles.deleteBtn}
              onClick={() => handleDelete(item)}
            >
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  </table>
</div>

      <h2 style={styles.sectionTitle}>
  Teacher Change Requests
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
            "linear-gradient(90deg,#16A34A,#22C55E)",
          color: "#fff",
        }}
      >
        <th style={styles.th}>Teacher</th>
        <th style={styles.th}>Course</th>
        <th style={styles.th}>Requested Day</th>
        <th style={styles.th}>Requested Time</th>
        <th style={styles.th}>Reason</th>
        <th style={styles.th}>Status</th>
        <th style={styles.th}>Actions</th>
      </tr>
    </thead>

    <tbody>
      {requests.map((request, index) => (
        <tr
          key={request.id}
          style={{
            background:
              index % 2 === 0
                ? "#FFFFFF"
                : "#F8FAFC",
          }}
        >
          <td style={styles.td}>
            {request.teacher_name}
          </td>

          <td style={styles.td}>
            {request.course_code}
          </td>

          <td style={styles.td}>
            {request.requested_day}
          </td>

          <td style={styles.td}>
            {request.requested_start_time} -{" "}
            {request.requested_end_time}
          </td>

          <td style={styles.td}>
            {request.reason}
          </td>

          <td style={styles.td}>
            {request.status}
          </td>

          <td style={styles.td}>
            {request.status === "Pending" && (
              <>
                <button
                  style={styles.approveBtn}
                  onClick={() => handleApprove(request)}
                >
                  Approve
                </button>

                <button
                  style={styles.rejectBtn}
                  onClick={() => handleReject(request)}
                >
                  Reject
                </button>
              </>
            )}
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
  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "18px",
    borderRadius: "10px",
    border: "1px solid #dbe4ee",
    background: "#f8fafc",
    fontSize: "15px",
    color: "#0f172a",
    outline: "none",
  },

  formCard: {
    background: "#fff",
    borderRadius: "18px",
    padding: "30px",
    marginBottom: "30px",
    boxShadow: "0 10px 30px rgba(15,23,42,.08)",
    border: "1px solid #e2e8f0",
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
    textAlign: "center",
    fontSize: "15px",
  },

  td: {
    background: "#fff",
    padding: "18px",
    textAlign: "center",
    borderTop: "1px solid #edf2f7",
    borderBottom: "1px solid #edf2f7",
    color: "#334155",
    fontSize: "15px",
  },

  sectionTitle: {
    fontSize: "26px",
    fontWeight: "700",
    color: "#0f172a",
    marginBottom: "18px",
  },

  card: {
    background: "#fff",
    borderRadius: "18px",
    padding: "25px",
    marginBottom: "35px",
    border: "1px solid #e2e8f0",
    boxShadow: "0 10px 30px rgba(15,23,42,.08)",
    overflowX: "auto",
  },

  primaryButton: {
    background:
      "linear-gradient(135deg,#2563eb,#1d4ed8)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "12px 22px",
    fontWeight: 600,
    cursor: "pointer",
    boxShadow: "0 8px 20px rgba(37,99,235,.35)",
  },

  editBtn: {
    background:
      "linear-gradient(135deg,#f59e0b,#d97706)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "10px 18px",
    marginRight: "8px",
    cursor: "pointer",
    fontWeight: 600,
    boxShadow: "0 8px 20px rgba(245,158,11,.25)",
  },

  deleteBtn: {
    background:
      "linear-gradient(135deg,#ef4444,#dc2626)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "10px 18px",
    cursor: "pointer",
    fontWeight: 600,
    boxShadow: "0 8px 20px rgba(239,68,68,.25)",
  },

  approveBtn: {
    background:
      "linear-gradient(135deg,#22c55e,#16a34a)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "10px 18px",
    marginRight: "8px",
    cursor: "pointer",
    fontWeight: 600,
    boxShadow: "0 8px 20px rgba(34,197,94,.25)",
  },

  rejectBtn: {
    background:
      "linear-gradient(135deg,#ef4444,#dc2626)",
    color: "#fff",
    border: "none",
    borderRadius: "10px",
    padding: "10px 18px",
    cursor: "pointer",
    fontWeight: 600,
    boxShadow: "0 8px 20px rgba(239,68,68,.25)",
  },

  badge: {
    display: "inline-block",
    background: "#dbeafe",
    color: "#1d4ed8",
    padding: "6px 14px",
    borderRadius: "30px",
    fontWeight: 600,
    fontSize: "13px",
  },

  dayBadge: {
    display: "inline-block",
    background: "#ecfdf5",
    color: "#047857",
    padding: "6px 14px",
    borderRadius: "30px",
    fontWeight: 600,
    fontSize: "13px",
  },

  timeBadge: {
    display: "inline-block",
    background: "#f8fafc",
    color: "#0f172a",
    border: "1px solid #e2e8f0",
    padding: "6px 12px",
    borderRadius: "8px",
    fontWeight: 500,
    fontSize: "13px",
  },

  statusPending: {
    display: "inline-block",
    background: "#fef3c7",
    color: "#b45309",
    padding: "6px 14px",
    borderRadius: "30px",
    fontWeight: 600,
    fontSize: "13px",
  },

  statusApproved: {
    display: "inline-block",
    background: "#dcfce7",
    color: "#15803d",
    padding: "6px 14px",
    borderRadius: "30px",
    fontWeight: 600,
    fontSize: "13px",
  },

  statusRejected: {
    display: "inline-block",
    background: "#fee2e2",
    color: "#dc2626",
    padding: "6px 14px",
    borderRadius: "30px",
    fontWeight: 600,
    fontSize: "13px",
  },
};

export default AdminDashboard;
