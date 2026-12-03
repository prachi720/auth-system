const jwt = require('jsonwebtoken');
const JWT_SECRET = 'super_secret_intern_key_2026';

function verifyToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader ? authHeader.split(' ').at(1) : null;

  if (!token) {
    return res.status(401).json({ error: 'Access denied. Please log in first.' });
  }

  jwt.verify(token, JWT_SECRET, (err, decodedUser) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid or expired session token.' });
    }
    req.user = decodedUser;
    next();
  });
}

module.exports = { verifyToken, JWT_SECRET };
