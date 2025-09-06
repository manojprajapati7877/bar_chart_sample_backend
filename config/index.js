const sql = require('mssql/msnodesqlv8');
require('dotenv').config();

const config = {
connectionString: process.env.DB_CONNECTION
};

async function connectDB() {
  try {
    let pool = await sql.connect(config);
    console.log("Connected to SQL Server (Windows Authentication)");
    return pool;
  } catch (err) {
    console.error("Database connection failed:", err);
    throw err;
  }
}

module.exports = connectDB;
