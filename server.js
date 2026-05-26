const express = require("express");
const cors = require("cors");
const mysql = require("mysql2");

const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    port: 4669,
    user: "root",
    password: "root",
    database: "rating_platform"
});

// Connect Database
db.connect((err) => {
    if (err) {
        console.log("Database connection failed");
        console.log(err);
    } else {
        console.log("MySQL Connected");
    }
});

// Routes
app.use("/api/auth", authRoutes);

// Default Route
app.get("/", (req, res) => {
    res.send("API Running");
});

// Server Start
app.listen(5000, () => {
    console.log("Server running on port 5000");
});