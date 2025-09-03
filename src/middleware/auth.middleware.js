// src/middleware/auth.middleware.js
const jwt = require('jsonwebtoken'); // обов'язково підключити
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

// Дістає токен з Authorization: Bearer ... або з cookie "token"
function extractToken(req) {
  const auth = req.headers?.authorization || '';
  if (auth.startsWith('Bearer ')) return auth.slice(7);
  if (req.cookies?.token) return req.cookies.token;
  return null;
}

// Глобальний мідлвар: якщо токен валідний — кладе payload у req.user
function authenticateToken(req, res, next) {
  try {
    const token = extractToken(req);
    if (!token) {
      req.user = null;
      return next();
    }
    jwt.verify(token, JWT_SECRET, (err, payload) => {
      if (err) {
        req.user = null;
        return next();
      }
      req.user = payload; // { id, email, ... }
      return next();
    });
  } catch {
    req.user = null;
    return next();
  }
}

// Вимагає авторизацію
function requireAuth(req, res, next) {
  if (req.user) return next();
  return res.redirect('/login');
}

// Якщо користувач уже авторизований — не пускати на /login, /register
function redirectIfAuthenticated(req, res, next) {
  if (req.user) return res.redirect('/');
  return next();
}

module.exports = { authenticateToken, requireAuth, redirectIfAuthenticated };