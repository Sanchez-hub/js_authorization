const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth.controller');

// API
router.post('/register', authController.register);
router.post('/login', authController.login);
router.post('/logout', authController.logout);   // форма <form method="POST">
router.get('/logout', authController.logout);    // опційно для <a href="/api/auth/logout">

module.exports = router;
// тимчасовий лог для перевірки
console.log('typeof authController.register:', typeof authController.register);
console.log('typeof authController.login:', typeof authController.login);
console.log('typeof authController.logout:', typeof authController.logout);