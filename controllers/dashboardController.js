//const dashboardData = require("../Data/dashboardData");

const dashboardData = require("../Data/dashboardData");

// Controller function
const getDashboardData = (req, res) => {
  res.json(dashboardData);
};

module.exports = { getDashboardData };
