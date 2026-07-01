const db = require("../config/db");

// Teacher submits a request
const createRequest = (req, res) => {
  const {
    teacher_id,
    routine_id,
    requested_day,
    requested_room,
    requested_start_time,
    requested_end_time,
    reason,
  } = req.body;

  const sql = `
    INSERT INTO requests
    (
      teacher_id,
      routine_id,
      requested_day,
      requested_room,
      requested_start_time,
      requested_end_time,
      reason
    )
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [
      teacher_id,
      routine_id,
      requested_day,
      requested_room,
      requested_start_time,
      requested_end_time,
      reason,
    ],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Request submitted successfully",
      });
    }
  );
};

// Admin views all requests
const getRequests = (req, res) => {
  const sql = `
    SELECT
      requests.*,
      courses.course_code,
      users.name AS teacher_name
    FROM requests
    JOIN routine
      ON requests.routine_id = routine.id
    JOIN courses
      ON routine.course_id = courses.id
    JOIN users
      ON requests.teacher_id = users.id
    ORDER BY requests.created_at DESC
  `;

  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);

    res.json(result);
  });
};

module.exports = {
  createRequest,
  getRequests,
};