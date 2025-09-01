const bcrypt = require('bcryptjs');
const { User } = require('../models/user.model');

// невеличка проста перевірка email (можна замінити на ту, що тобі потрібна)
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Реєстрація
async function register(email, password) {
  email = String(email || '').trim().toLowerCase();
  password = String(password || '').trim();

  if (!email || !password) {
    throw new Error('Email і пароль обовʼязкові');
  }
  if (!isValidEmail(email)) {
    throw new Error('Некоректний email');
  }

  // чи існує такий email
  const exists = User.findByEmail(email);
  if (exists) {
    throw new Error('Користувач із таким email уже існує');
  }

  const passwordHash = await bcrypt.hash(password, 10);

  // Модель сама поставить id
  const created = User.create({
    email,
    passwordHash
  });

  // повертаємо «безпечні» дані
  return { id: created.id, email: created.email };
}

// Логін
async function login(email, password) {
  email = String(email || '').trim().toLowerCase();
  password = String(password || '').trim();

  if (!email || !password) {
    throw new Error('Email і пароль обовʼязкові');
  }

  const user = User.findByEmail(email);
  if (!user) {
    throw new Error('Користувача не знайдено');
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    throw new Error('Невірний пароль');
  }

  // повертаємо «безпечні» дані
  return { id: user.id, email: user.email };
}

module.exports = { register, login };