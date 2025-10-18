const { getAdminByUsername } = require("../models/userModel");

exports.loginAdmin = async (req, res) => {
  const { username, password } = req.body;

  try {
    const admin = await getAdminByUsername(username);

    if (admin && admin.Password === password) {
      return res.json({ success: true, message: "Logged in" });
    } else {
      return res
        .status(401)
        .json({ success: false, message: "Invalid credentials" });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ success: false, message: "Server error" });
  }
};
