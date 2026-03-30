const express = require("express");
const router = express.Router();
const {
  getAllStudents,
  updateStudent,
  deleteStudent,
  getMyData,
  dashboard,
  addStudent,
} = require("../Controllers/studentController");

const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

// Student Route (must come BEFORE /:id routes)
router.get("/me", auth, role("student"), getMyData);

// Admin Routes
router.get("/", auth, role("admin"), getAllStudents);
router.post("/", auth, role("admin"), addStudent);
router.get("/dashboard", auth, role("admin"), dashboard);
router.put("/:id", auth, role("admin"), updateStudent);
router.delete("/:id", auth, role("admin"), deleteStudent);

module.exports = router;