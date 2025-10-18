const sql = require("mssql");
const { poolPromise } = require("../config/db");

// Insert Registration + Notification using Stored Procedure
async function addRegistration({ name, email, phone, course }) {
  try {
    const pool = await poolPromise;

    const result = await pool
      .request()
      .input("Name", sql.NVarChar(100), name)
      .input("Email", sql.NVarChar(100), email)
      .input("Phone", sql.NVarChar(20), phone)
      .input("Course", sql.NVarChar(100), course)
      .execute("sp_AddRegistrationAndNotify");

    const insertedRecord = result.recordset[0];

    return {
      success: true,
      message: "✅ Registration added successfully!",
      data: insertedRecord,
    };
  } catch (err) {
    console.error("❌ Database Error:", err);
    return {
      success: false,
      message: "Failed to add registration.",
      error: err.message,
    };
  }
}

// Get All Registrations
async function GetAllRegistrations() {
  const pool = await poolPromise;
  const result = await pool
    .request()
    .query("SELECT * FROM Registrations ORDER BY Id DESC");
  return result.recordset;
}

module.exports = { addRegistration, GetAllRegistrations };
