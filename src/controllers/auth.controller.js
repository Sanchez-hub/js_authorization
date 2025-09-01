const authService = require('../services/auth.service');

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
    req.session.user = { id: user.id, email: user.email };
    res.redirect('/');
  } catch (e) {
    res.status(400).send(e.message);
  }
};

exports.logout = (req, res) => {
  req.session.destroy(err => {
    if (err) return res.status(500).send('Не вдалося завершити сесію');
    res.clearCookie('connect.sid');    // прибираємо cookie сесії
    res.redirect(303, '/');            // повертаємо на головну
  });
};