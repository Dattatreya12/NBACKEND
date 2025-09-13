const express = require("express");
const router = express.Router();
const {
  registerUser,
  fetchRegistrations,
} = require("../controllers/registrationController");

// Routes
router.post("/register", registerUser);
router.get("/registrations", fetchRegistrations);

module.exports = router;
