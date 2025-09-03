const jwt = require('jsonwebtoken');
const authService = require('../services/auth.service');

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const JWT_EXPIRES_IN = '24h';

exports.register = async (req, res) => {
  try {
    const { email, password } = req.body;
    await authService.register(email, password);
    res.redirect('/login');
  } catch (e) {
    res.status(400).send(e.message);
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await authService.login(email, password);
    
    // Створюємо JWT токен
    const token = jwt.sign(
      { id: user.id, email: user.email },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );
    
    // Зберігаємо токен в cookie
    res.cookie('token', token, {
      httpOnly: true, // захищає від XSS
      secure: process.env.NODE_ENV === 'production', // HTTPS тільки в продакшені
      maxAge: 24 * 60 * 60 * 1000 // 24 години
    });
    
    res.redirect('/');
  } catch (e) {
    res.status(400).send(e.message);
  }
};

exports.logout = (req, res) => {
  // Видаляємо токен з cookie
  res.clearCookie('token');
  res.redirect('/');
};