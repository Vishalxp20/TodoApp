const express = require("express");
const app = express();

require("dotenv").config();
const PORT = process.env.PORT || 4000;

// Middleware
app.use(express.json());

// Routes
const todoRoutes = require("./routes/todos");

app.use("/api/v1", todoRoutes);

// Database
const dbConnect = require("./config/database");
dbConnect();

// Home route
app.get("/", (req, res) => {
  res.send("<h1>This is HOMEPAGE baby</h1>");
});

// Server
app.listen(PORT, () => {
  console.log(`Server started successfully at ${PORT}`);
});
