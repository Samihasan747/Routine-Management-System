import React from "react";
import MainLayout from "../../layouts/MainLayout";

function AdminDashboard() {
  // Temporary routine data
  const routine = [
    {
      id: 1,
      course: "CSE101",
      teacher: "Dr. Rahman",
      room: "401",
      time: "09:00 AM - 10:00 AM",
    },
    {
      id: 2,
      course: "CSE203",
      teacher: "Dr. Karim",
      room: "305",
      time: "10:00 AM - 11:00 AM",
    },
    {
      id: 3,
      course: "MAT201",
      teacher: "Dr. Ahmed",
      room: "210",
      time: "11:00 AM - 12:00 PM",
    },
  ];

  const handleAdd = () => {
    alert("Add Routine (Coming Soon)");
  };

  const handleEdit = (course) => {
    alert(`Edit ${course}`);
  };

  const handleDelete = (course) => {
    alert(`Delete ${course}`);
  };

  const handleApprove = (course) => {
    alert(`Approved request for ${course}`);
  };

  const handleReject = (course) => {
    alert(`Rejected request for ${course}`);
  };

  return (
    <MainLayout
      title="Routine Management System"
      role="Admin"
    >
      <h1>Admin Dashboard</h1>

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
            <th style={styles.th}>Teacher</th>
            <th style={styles.th}>Room</th>
            <th style={styles.th}>Time</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>

        <tbody>
          {routine.map((item) => (
            <tr key={item.id}>
              <td style={styles.td}>{item.course}</td>
              <td style={styles.td}>{item.teacher}</td>
              <td style={styles.td}>{item.room}</td>
              <td style={styles.td}>{item.time}</td>

              <td style={styles.td}>
                <button
                  style={styles.editBtn}
                  onClick={() => handleEdit(item.course)}
                >
                  Edit
                </button>

                <button
                  style={styles.deleteBtn}
                  onClick={() => handleDelete(item.course)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 style={{ marginTop: "40px" }}>Teacher Change Requests</h2>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "#fff",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#4CAF50", color: "#fff" }}>
            <th style={styles.th}>Teacher</th>
            <th style={styles.th}>Course</th>
            <th style={styles.th}>Requested Change</th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td style={styles.td}>Dr. Karim</td>
            <td style={styles.td}>CSE203</td>
            <td style={styles.td}>Move to 2:00 PM</td>

            <td style={styles.td}>
              <button
                style={styles.approveBtn}
                onClick={() => handleApprove("CSE203")}
              >
                Approve
              </button>

              <button
                style={styles.rejectBtn}
                onClick={() => handleReject("CSE203")}
              >
                Reject
              </button>
            </td>
          </tr>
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

  editBtn: {
    backgroundColor: "#FFC107",
    border: "none",
    padding: "8px 12px",
    marginRight: "8px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  deleteBtn: {
    backgroundColor: "#F44336",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  approveBtn: {
    backgroundColor: "#4CAF50",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    marginRight: "8px",
    borderRadius: "5px",
    cursor: "pointer",
  },

  rejectBtn: {
    backgroundColor: "#F44336",
    color: "#fff",
    border: "none",
    padding: "8px 12px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};

export default AdminDashboard;