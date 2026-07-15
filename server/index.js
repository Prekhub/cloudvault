const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5000;

const db = require("./config/db");

const authRoutes = require("./routes/authRoutes");
const fileRoutes = require("./routes/fileRoutes");


// Middleware
app.use(cors());
app.use(express.json());


// Home Route
app.get("/", (req, res) => {
    res.send("🚀 CloudVault API is running...");
});


// Routes
app.use("/", authRoutes);
app.use("/", fileRoutes);


// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});