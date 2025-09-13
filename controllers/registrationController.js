const {
  addRegistration,
  GetAllRegistrations,
} = require("../models/registrationModel");

const registerUser = async (req, res) => {
  try {
    await addRegistration(req.body);
    res.status(201).json({ message: "✅ Registration Successful" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "❌ Registration Failed" });
  }
};

const fetchRegistrations = async (req, res) => {
  try {
    const registrations = await GetAllRegistrations();
    res.json(registrations);
  } catch (err) {
    res.status(500).json({ error: "❌ Could not fetch registrations" });
  }
};

module.exports = { registerUser, fetchRegistrations };
