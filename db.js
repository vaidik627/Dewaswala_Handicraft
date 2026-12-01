// Database connection. Values come from the hosting Node.js app settings (never written in this file).
const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  charset: 'utf8mb4',
  waitForConnections: true,
  connectionLimit: 5,
  // MySQL 8 login (caching_sha2_password) needs the server's key when its login cache is empty, e.g. after a DB restart
  allowPublicKeyRetrieval: true
});

module.exports = pool;
