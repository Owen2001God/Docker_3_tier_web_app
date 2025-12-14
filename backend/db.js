const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "db",          // MySQL service name
  user: "root",
  password: "root",
  database: "appdb"
});

connection.connect((err) => {
  if (err) {
    console.error("❌ MySQL connection failed:", err);
    return;
  }
  console.log("✅ Connected to MySQL");
});

module.exports = connection;
