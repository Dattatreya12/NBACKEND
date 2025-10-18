const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const dotenv = require("dotenv");

dotenv.config();
const app = express();

//middlewares
app.use(cors());
app.use(express.json());

// Routes

const registrationRoutes = require("./routes/registrationRoutes");
app.use("/api", registrationRoutes);

const dashboardRoutes = require("./routes/dashboardRoutes");
app.use("/api/dashboard", dashboardRoutes);

const notificationRoutes = require("./routes/notificationRoutes");
app.use("/api/notifications", notificationRoutes);

const adminRoutes = require("./routes/adminRoutes");
app.use("/api/admin", adminRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});
//app.use("/api/auth", require("./routes/authRoutes"));
//app.use("/api/portfolio", require("./routes/portfolioRoutes"));

//Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
