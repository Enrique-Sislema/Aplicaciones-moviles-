const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { createUser, findByEmail } = require('../models/userModel');

const register = async ({ name, email, password, role }) => {
  // check existing
  const existing = await findByEmail(email);
  if (existing) throw new Error('Email already in use');

  const hashed = await bcrypt.hash(password, 10);
  const user = await createUser({ name, email, password: hashed, role });
  return user;
};

const login = async ({ email, password }) => {
  const user = await findByEmail(email);
  if (!user) throw new Error('Invalid credentials');

  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error('Invalid credentials');

  // create JWT
  const payload = { id: user.id, role: user.role };
  const token = jwt.sign(payload, process.env.TOKEN_SECRET, { expiresIn: '1h' });
  return { token, user: { id: user.id, name: user.name, email: user.email, role: user.role } };
};

module.exports = { register, login };