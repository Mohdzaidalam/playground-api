require("dotenv").config();
const express = require("express");
const connectDB = require("./config/db");
const path = require("path");

const app = express();

// ✅ Connect Database
connectDB();

// ✅ Middleware 
app.use(express.json()); // Parse JSON
app.use(express.urlencoded({ extended: true })); // Parse form-urlencoded

// ✅ Serve uploaded files statically
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// ✅ Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/playgrounds", require("./routes/playgroundRoutes"));

// ✅ Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
