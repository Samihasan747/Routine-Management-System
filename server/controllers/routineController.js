const db = require("../config/db");

const getRoutine = (req, res) => {
  const sql = `
    SELECT
      routine.id,
      courses.course_code,
      courses.course_name,
      users.name AS teacher,
      rooms.room_number,
      routine.day,
      routine.start_time,
      routine.end_time
    FROM routine
    JOIN courses ON routine.course_id = courses.id
    JOIN users ON routine.teacher_id = users.id
    JOIN rooms ON routine.room_id = rooms.id
    ORDER BY routine.day, routine.start_time;
  `;

  db.query(sql, (err, result) => {
    if (err) {
      return res.status(500).json(err);
    }

    res.json(result);
  });
};

module.exports = {
  getRoutine,
};