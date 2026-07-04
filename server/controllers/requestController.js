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

  const roomId =
  requested_room === "" ||
  requested_room === undefined ||
  requested_room === null
    ? null
    : Number(requested_room);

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
  roomId,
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

const approveRequest = (req, res) => {
  const { id } = req.params;

  // Get request details
  db.query(
    "SELECT * FROM requests WHERE id = ?",
    [id],
    (err, requestResult) => {
      if (err) return res.status(500).json(err);

      if (requestResult.length === 0) {
        return res.status(404).json({
          message: "Request not found",
        });
      }

      const request = requestResult[0];

      // Update routine
      db.query(
        `
        UPDATE routine
        SET
          day = ?,
          room_id = ?,
          start_time = ?,
          end_time = ?
        WHERE id = ?
      `,
        [
          request.requested_day,
          request.requested_room,
          request.requested_start_time,
          request.requested_end_time,
          request.routine_id,
        ],
        (err) => {
          if (err) return res.status(500).json(err);

          // Update request status
          db.query(
            `
            UPDATE requests
            SET status='Approved'
            WHERE id=?
          `,
            [id],
            (err) => {
              if (err) return res.status(500).json(err);

              res.json({
                success: true,
                message: "Request Approved",
              });
            }
          );
        }
      );
    }
  );
};

const rejectRequest = (req, res) => {
  const { id } = req.params;

  db.query(
    `
    UPDATE requests
    SET status='Rejected'
    WHERE id=?
  `,
    [id],
    (err) => {
      if (err) return res.status(500).json(err);

      res.json({
        success: true,
        message: "Request Rejected",
      });
    }
  );
};

module.exports = {
  createRequest,
  getRequests,
  approveRequest,
  rejectRequest,
};