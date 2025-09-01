const users = [];

class User {
  constructor({ id, email, passwordHash }) {
    this.id = id;
    this.email = email;
    this.passwordHash = passwordHash;
  }

  static create({ email, passwordHash }) {
    const user = new User({
      id: users.length + 1,
      email,
      passwordHash
    });
    users.push(user);
    return user;
  }

  static findByEmail(email) {
    return users.find(u => u.email === email);
  }
}

module.exports = { User, users };