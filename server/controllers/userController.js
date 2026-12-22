import bcrypt from 'bcryptjs';
import { pool } from '../data/db.js';
import { SELECT_RECIPES } from './recipeController.js';

const SELECT_USER = `
  select id, first_name as "firstName", last_name as "lastName",
         email, password_hash as "passwordHash"
  from users
`;

const toPublicUser = ({ passwordHash, ...rest }) => rest;

const startSession = (req, res, user, status = 200) => {
  req.session.regenerate((err) => {
    if (err) return res.status(500).json({ message: 'Session error' });

    req.session.userId = user.id;
    res.status(status).json(toPublicUser(user));
  });
};

export const signup = async (req, res) => {
  const { firstName, lastName, email, password } = req.body;
  const fields = [firstName, lastName, email, password];

  if (!fields.every((f) => typeof f === 'string' && f.trim())) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  if (password.length < 8) {
    return res
      .status(400)
      .json({ message: 'Password needs at least 8 characters' });
  }

  try {
    const hash = await bcrypt.hash(password, 12);
    const { rows } = await pool.query(
      `insert into users (first_name, last_name, email, password_hash)
       values ($1, $2, $3, $4)
       returning id, first_name as "firstName", last_name as "lastName", email`,
      [firstName.trim(), lastName.trim(), email.trim().toLowerCase(), hash],
    );

    startSession(req, res, rows[0], 201);
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ message: 'Email is already registered' });
    }
    console.error(err);
    res.status(500).json({ message: 'Signup failed' });
  }
};

export const login = async (req, res) => {
  const { email, password } = req.body;

  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Email and password are required' });
  }

  try {
    const { rows } = await pool.query(`${SELECT_USER} where email = $1`, [
      email.trim().toLowerCase(),
    ]);
    const user = rows[0];
    const valid = user && (await bcrypt.compare(password, user.passwordHash));

    if (!valid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    startSession(req, res, user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Login failed' });
  }
};

export const me = async (req, res) => {
  try {
    const { rows } = await pool.query(`${SELECT_USER} where id = $1`, [
      req.session.userId ?? null,
    ]);

    if (!rows[0]) return res.status(401).json({ message: 'Not logged in' });

    res.json(toPublicUser(rows[0]));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not check session' });
  }
};

export const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) return res.status(500).json({ message: 'Could not log out' });

    res.clearCookie('connect.sid');
    res.json({ message: 'Logged out' });
  });
};

export const getUserById = async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return res.status(404).json({ message: 'User not found' });
  }

  try {
    const { rows } = await pool.query(
      `select id, first_name as "firstName", last_name as "lastName"
       from users where id = $1`,
      [id],
    );

    if (!rows[0]) return res.status(404).json({ message: 'User not found' });

    const { rows: recipes } = await pool.query(
      `${SELECT_RECIPES} where r.author_id = $1 order by r.id desc`,
      [id],
    );

    res.json({ ...rows[0], recipes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not load user' });
  }
};
