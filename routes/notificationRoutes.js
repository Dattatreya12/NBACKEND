const express = require("express");
const router = express.Router();
const {
  fetchNotifications,
  readNotification,
} = require("../controllers/notificationController");

// GET unread notifications
router.get("/", fetchNotifications);

// POST mark as read
router.post("/read/:id", readNotification);

module.exports = router;
