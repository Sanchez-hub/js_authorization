const express = require('express');
const path = require('path');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const authMiddleware = require('./middleware/auth.middleware');

const app = express();

// !!! Порядок важливий
app.use(cookieParser());                           // 1) cookies
app.use(express.urlencoded({ extended: false }));  // 2) body (forms)
app.use(express.json());                           // 3) body (json)
app.use(express.static(path.join(__dirname, '..', 'public'))); // 4) статика (CSS)

// 5) JWT-мідлвар, наповнює req.user якщо є валідний токен
app.use(authMiddleware.authenticateToken);

// (опційно) зробимо user доступним у всіх EJS через res.locals.user
app.use((req, res, next) => {
  res.locals.user = req.user || null;
  next();
});

// View engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Публічна головна
app.get('/', (req, res) => res.render('home'));

// Лише для НЕзалогінених
app.get('/login',    authMiddleware.redirectIfAuthenticated, (req, res) => res.render('login'));
app.get('/register', authMiddleware.redirectIfAuthenticated, (req, res) => res.render('register'));


// Захищені сторінки
app.get('/profile',   authMiddleware.requireAuth, (req, res) => res.render('profile',   { user: req.user }));
app.get('/dashboard', authMiddleware.requireAuth, (req, res) => res.render('dashboard', { user: req.user }));

// API
app.use('', authRoutes);

// 404
app.use('*', (req, res) => res.status(404).render('404'));

module.exports = app;