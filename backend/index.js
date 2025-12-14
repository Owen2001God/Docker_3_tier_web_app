const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();
app.use(cors());
app.use(express.json());

// Create table if not exists
db.query(`
  CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    email VARCHAR(100)
  )
`);

// POST – save user data
app.post("/users", (req, res) => {
  const { name, email } = req.body;

  const sql = "INSERT INTO users (name, email) VALUES (?, ?)";
  db.query(sql, [name, email], (err) => {
    if (err) {
      return res.status(500).json({ message: "DB error" });
    }
    res.json({ message: "User saved successfully" });
  });
});

// GET – fetch users
app.get("/users", (req, res) => {
  db.query("SELECT * FROM users", (err, results) => {
    if (err) {
      return res.status(500).json({ message: "DB error" });
    }
    res.json(results);
  });
});

app.listen(3000, () => {
  console.log("🚀 Backend running on port 3000");
});
