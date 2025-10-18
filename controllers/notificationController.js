const { getNotifications, markAsRead } = require("../models/notificationModel");

const fetchNotifications = async (req, res) => {
  try {
    const notifications = await getNotifications();
    res.json(notifications);
  } catch (err) {
    console.error("Fetch Notifications Error:", err); // <- check console
    res.status(500).json({ error: "❌ Could not fetch notifications" });
  }
};

const readNotification = async (req, res) => {
  try {
    const { id } = req.params;
    await markAsRead(id);
    res.json({ success: true, message: "Notification marked as read" });
  } catch (err) {
    console.error("Mark As Read Error:", err); // <- check console
    res.status(500).json({ error: "❌ Could not mark notification as read" });
  }
};

module.exports = { fetchNotifications, readNotification };
