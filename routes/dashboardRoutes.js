const express = require("express");
const router = express.Router();
const { getDashboardData } = require("../controllers/dashboardController");

// Routes
router.get("/", getDashboardData);

module.exports = router;
