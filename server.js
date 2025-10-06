const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// ✅ MySQL connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",        // change if needed
  password: "your_password",
  database: "freelancer_db" // change to your actual DB name
});

db.connect(err => {
  if (err) {
    console.error("❌ Database connection failed:", err);
  } else {
    console.log("✅ Connected to MySQL!");
  }
});

// ✅ Get all freelancers
app.get("/api/freelancers", (req, res) => {
  const sql = "SELECT * FROM freelancers";
  db.query(sql, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

// ✅ Add a new freelancer
app.post("/api/freelancers", (req, res) => {
  const { name, skills, rating, email } = req.body;
  const sql = "INSERT INTO freelancers (name, skills, rating, email) VALUES (?, ?, ?, ?)";
  db.query(sql, [name, skills, rating, email], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Freelancer added successfully!" });
  });
});

app.listen(5000, () => {
  console.log("🚀 Server running on port 5000");
});
