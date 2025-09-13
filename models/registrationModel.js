const sql = require("mssql");
const { poolPromise } = require("../config/db");

//innser Reg

async function addRegistration({ name, email, phone, course }) {
  const pool = await poolPromise;
  const result = await pool
    .request()
    .input("Name", sql.NVarChar, name)
    .input("Email", sql.NVarChar, email)
    .input("Phone", sql.NVarChar, phone)
    .input("Course", sql.NVarChar, course)
    .input("RegisteredAt", sql.DateTime, new Date()) // <-- add RegisteredAt)
    .query(
      "INSERT INTO Registrations (Name, Email, Phone,Course,RegisteredAt) VALUES (@Name, @Email, @Phone,@Course,@RegisteredAt)"
    );
  return result;
}

//Get All Registrations
async function GetAllRegistrations() {
  const pool = await poolPromise;
  const result = await pool
    .request()
    .query("SELECT * From Registrations ORDER BY Id DESC");
  return result.recordset;
}

module.exports = { addRegistration, GetAllRegistrations };
