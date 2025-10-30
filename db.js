const mysql = require('mysql2');
const bcrypt = require('bcryptjs');

// Load configuration
let config;
try {
  config = require('./config/env');
} catch (e) {
  // Fallback configuration for environments without config file
  config = {
    db: {
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || 'As120340560',
      database: process.env.DB_NAME || 'perfume_store_db'
    }
  };
}

// Create connection to MySQL database
const connection = mysql.createConnection({
  host: config.db.host,
  user: config.db.user,
  password: config.db.password,
  database: config.db.database,
  charset: 'utf8mb4',
  connectTimeout: 30000,
  acquireTimeout: 30000,
  timeout: 30000
});

// Connect to database
connection.connect((err) => {
  if (err) {
    console.error('Error connecting to database:', err);
    // Don't exit in serverless environment
    if (process.env.VERCEL) {
      console.log('Running in Vercel environment, continuing without database connection for now');
    }
  } else {
    console.log('Successfully connected to the database.');
  }
});

module.exports = connection;