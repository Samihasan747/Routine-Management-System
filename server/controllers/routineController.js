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

const getCourses = (req, res) => {
  db.query(
    "SELECT id, course_code FROM courses ORDER BY course_code",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};

const getTeachers = (req, res) => {
  db.query(
    "SELECT id, name FROM users WHERE role='teacher' ORDER BY name",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};

const getRooms = (req, res) => {
  db.query(
    "SELECT id, room_number FROM rooms ORDER BY room_number",
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.json(result);
    }
  );
};

const addRoutine = (req, res) => {
  const {
    course_id,
    teacher_id,
    room_id,
    day,
    start_time,
    end_time,
  } = req.body;

  const sql = `
    INSERT INTO routine
    (course_id, teacher_id, room_id, day, start_time, end_time)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  

  db.query(
    sql,
    [
      course_id,
      teacher_id,
      room_id,
      day,
      start_time,
      end_time,
    ],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        message: "Routine added successfully",
      });
    }
  );
};

const deleteRoutine = (req, res) => {
  const { id } = req.params;

  db.query(
    "DELETE FROM routine WHERE id = ?",
    [id],
    (err, result) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        message: "Routine deleted successfully",
      });
    }
  );
};

const updateRoutine = (req, res) => {
  const { id } = req.params;

  const {
    course_id,
    teacher_id,
    room_id,
    day,
    start_time,
    end_time,
  } = req.body;

  const sql = `
    UPDATE routine
    SET
      course_id = ?,
      teacher_id = ?,
      room_id = ?,
      day = ?,
      start_time = ?,
      end_time = ?
    WHERE id = ?
  `;

  db.query(
    sql,
    [
      course_id,
      teacher_id,
      room_id,
      day,
      start_time,
      end_time,
      id,
    ],
    (err) => {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        success: true,
        message: "Routine updated successfully",
      });
    }
  );
};

module.exports = {
  getRoutine,
  getCourses,
  getTeachers,
  getRooms,
  addRoutine,
  deleteRoutine,
  updateRoutine,
};