const express = require('express');
const path = require('path');
const session = require('express-session');
const authRoutes = require('./routes/auth.routes');

const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(session({
  secret: 'supersecretkey',
  resave: false,
  saveUninitialized: false
}));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.get('/', (req, res) => {
  if (req.session.user) {
    res.render('dashboard', { user: req.session.user });
  } else {
    res.render('home');
  }
});

app.get('/login', (req, res) => res.render('login'));
app.get('/register', (req, res) => res.render('register'));
app.get('/logout', (req, res) => res.render('logout'));
// 🔴 ВАЖЛИВО: підключення API
app.use('', authRoutes);

module.exports = app;