const mysql = require("mysql2/promise");

const pool = mysql.createPool({
  host: "db",
  user: "root",
  password: "root",
  database: "appdb",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log("✅ Connected to MySQL");
    connection.release();
  } catch (err) {
    console.error("❌ MySQL not ready, retrying in 5 seconds...");
    setTimeout(testConnection, 5000);
  }
}

testConnection();

module.exports = pool;
