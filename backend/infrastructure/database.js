const mysql = require('mysql2/promise');

const {
  DATABASE_HOST,
  DATABASE_NAME,
  DATABASE_USER,
  DATABASE_PASSWORD,
  NODE_ENV,
} = process.env;

const pool = mysql.createPool({
  host: DATABASE_HOST,
  database: DATABASE_NAME,
  user: DATABASE_USER,
  password: DATABASE_PASSWORD,
  allowPublicKeyRetrieval:
    NODE_ENV === 'development' &&
    DATABASE_HOST === '127.0.0.1',
});



module.exports = { pool };
