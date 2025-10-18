const sql = require("mssql");
const { poolPromise } = require("../config/db");

exports.getAdminByUsername = async (username) => {
  const pool = await poolPromise;
  const result = await pool
    .request()
    .input("Username", sql.NVarChar, username)
    .query("SELECT * FROM Users WHERE Username = @Username AND Role = 'Admin'");
  return result.recordset[0];
};
