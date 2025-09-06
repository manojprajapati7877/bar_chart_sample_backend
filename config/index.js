const sql = require('mssql/msnodesqlv8');
require('dotenv').config();

const config = {
connectionString: process.env.DB_CONNECTION
};
let pool;

async function connectDB() {
  try {
   if (!pool) {
    pool = await sql.connect(config);
    console.log("Connected to SQL Server (Windows Authentication)");
  }
  return pool;
  } catch (err) {
    console.error("Database connection failed:", err);
    throw err;
  }
}

module.exports = {
  connectDB,
  getPool: () => pool 
};

