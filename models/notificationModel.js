const sql = require("mssql");
const { poolPromise } = require("../config/db");

// Insert Notification
async function addNotification({ message, isRead = false }) {
  const pool = await poolPromise;
  const result = await pool
    .request()
    .input("Message", sql.NVarChar, message)
    .input("IsRead", sql.Bit, isRead)
    .input("CreatedAt", sql.DateTime, new Date())
    .query(
      "INSERT INTO Notifications (Message, IsRead, CreatedAt) VALUES (@Message, @IsRead, @CreatedAt)"
    );
  return result;
}

// Get all notifications
async function getNotifications() {
  const pool = await poolPromise;
  const result = await pool
    .request()
    .query("SELECT * FROM Notifications ORDER BY CreatedAt DESC");
  return result.recordset;
}

// Mark as read
async function markAsRead(id) {
  const pool = await poolPromise;
  const result = await pool
    .request()
    .input("Id", sql.Int, id)
    .query("UPDATE Notifications SET IsRead = 1 WHERE Id = @Id");
  return result;
}

module.exports = { addNotification, getNotifications, markAsRead };
