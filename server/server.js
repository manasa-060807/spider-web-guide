// SPIDER WEB GUIDE — Express server
// Serves the frontend and exposes a couple of mock API routes
// wired to MySQL (see schema.sql). Swap the mock logic for real
// queries once you've run the schema against your database.

require('dotenv').config();
const express = require('express');
const path = require('path');
const mysql = require('mysql2/promise');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// ---- MySQL pool (optional — app runs fine without it for the demo UI) ----
let pool;
function getPool() {
  if (!pool) {
    pool = mysql.createPool({
      host: process.env.DB_HOST || 'localhost',
      user: process.env.DB_USER || 'root',
      password: process.env.DB_PASSWORD || '',
      database: process.env.DB_NAME || 'spider_web_guide',
      waitForConnections: true,
      connectionLimit: 10
    });
  }
  return pool;
}

// ---- health check ----
app.get('/api/health', (req, res) => res.json({ ok: true }));

// ---- mock register/login (demo parity with mockLogin() in the frontend) ----
app.post('/api/register', async (req, res) => {
  const { name, email, department, password } = req.body || {};
  if (!name || !email || !department || !password) {
    return res.status(400).json({ ok: false, message: 'All fields are required.' });
  }
  try {
    const db = getPool();
    await db.query(
      'INSERT INTO users (name, email, department, password_hash) VALUES (?, ?, ?, ?)',
      [name, email, department, password] // NOTE: hash the password before storing in production
    );
    res.json({ ok: true, message: 'Registered.' });
  } catch (err) {
    // Falls back to a mock success if no DB is configured yet, so the
    // demo still works out of the box.
    res.json({ ok: true, message: 'Registered (mock — DB not connected).' });
  }
});

app.post('/api/login', async (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ ok: false, message: 'Email and password are required.' });
  }
  res.json({ ok: true, message: 'Welcome to the web!' });
});

app.listen(PORT, () => {
  console.log(`Spider Web Guide running at http://localhost:${PORT}`);
});
