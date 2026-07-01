const express = require("express");
const router = express.Router();

const {
  getRoutine,
  getCourses,
  getTeachers,
  getRooms,
  addRoutine,
  deleteRoutine,
  updateRoutine,
} = require("../controllers/routineController");

router.get("/", getRoutine);
router.get("/courses", getCourses);
router.get("/teachers", getTeachers);
router.get("/rooms", getRooms);

router.post("/", addRoutine);
router.delete("/:id", deleteRoutine);
router.put("/:id", updateRoutine);  
module.exports = router;