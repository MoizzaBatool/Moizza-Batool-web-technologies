const bcrypt = require('bcryptjs');
const User = require('../models/User');

exports.register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password || password.length < 8) {
      return res.status(400).json({ error: 'Name, email and a password of 8+ characters are required' });
    }
    if (await User.findOne({ email: String(email).toLowerCase() })) {
      return res.status(409).json({ error: 'Email already registered' });
    }
    const passwordHash = await bcrypt.hash(password, 10); // never store the plain password
    const user = await User.create({ name, email, passwordHash });
    req.session.userId = user._id;
    res.status(201).json({ data: { name: user.name } });
  } catch (err) {
    next(err);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body || {};
    const user = email && await User.findOne({ email: String(email).toLowerCase() });
    if (!user || !password || !(await bcrypt.compare(password, user.passwordHash))) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }
    req.session.userId = user._id;
    res.status(200).json({ data: { name: user.name } });
  } catch (err) {
    next(err);
  }
};

exports.logout = (req, res) => {
  req.session.destroy(() => res.status(204).send());
};

exports.me = (req, res) => {
  res.status(200).json({ data: { loggedIn: Boolean(req.session.userId) } });
};
