const express = require("express");
const router = express.Router();
const { signup, login, changePassword, resetPassword } = require("../Controllers/authController");
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");

router.post("/signup", signup);
router.post("/login", login);
router.post("/change-password", auth, changePassword);
router.post("/reset-password", auth, role("admin"), resetPassword);

module.exports = router;