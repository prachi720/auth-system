const express = require('express');
const mysql = require('mysql2');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const path = require('path');
const { verifyToken, JWT_SECRET } = require('./middleware/authMiddleware');

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// MySQL Connection
const db = mysql.createPool({
  host: '127.0.0.1',
  user: 'intern_user',
  password: 'intern123',
  database: 'auth_system_db'
});

// 1. REGISTER (/api/auth/register)
app.post('/api/auth/register', (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password || password.length < 6) {
    return res.status(400).json({ error: 'All fields required. Password must be at least 6 characters.' });
  }

  db.query('SELECT id FROM users WHERE email = ?', [email.trim()], async (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error while checking email.' });
    if (results.length > 0) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const sql = 'INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)';
    db.query(sql, [username.trim(), email.trim(), hashedPassword], (insertErr) => {
      if (insertErr) return res.status(500).json({ error: 'Registration failed.' });
      res.status(201).json({ message: 'Registration successful! Please log in.' });
    });
  });
});

// 2. LOGIN (/api/auth/login)
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: 'Please enter both email and password.' });
  }

  db.query('SELECT * FROM users WHERE email = ?', [email.trim()], async (err, results) => {
    if (err) return res.status(500).json({ error: 'Database error during login.' });
    if (results.length === 0) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const user = results.at(0);
    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }

    const token = jwt.sign(
      { id: user.id, username: user.username, email: user.email },
      JWT_SECRET,
      { expiresIn: '2h' }
    );

    res.json({ message: 'Login successful!', token });
  });
});

// 3. PROTECTED DASHBOARD (/api/auth/dashboard)
app.get('/api/auth/dashboard', verifyToken, (req, res) => {
  res.json({
    message: `Welcome back, ${req.user.username}!`,
    user: req.user,
    secretNote: 'This data is protected by JWT middleware and only visible to authenticated users.'
  });
});

app.listen(PORT, () => {
  console.log(`Auth System running on http://localhost:${PORT}`);
});
