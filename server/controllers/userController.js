import bcrypt from 'bcryptjs';
import users from '../data/users.js';

const toPublicUser = ({ passwordHash, ...rest }) => rest;

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  const user = users.find(
    (u) => u.email.toLowerCase() === email.trim().toLowerCase(),
  );

  const valid = user && (await bcrypt.compare(password, user.passwordHash));

  if (!valid) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  req.session.regenerate((err) => {
    if (err) return res.status(500).json({ message: 'Session error' });

    req.session.userId = user.id;
    res.json(toPublicUser(user));
  });
};

export const me = (req, res) => {
  const user = users.find((u) => u.id === req.session.userId);

  if (!user) return res.status(401).json({ message: 'Not logged in' });

  res.json(toPublicUser(user));
};

export const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ message: 'Could not log out' });

    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out' });
  });
};
