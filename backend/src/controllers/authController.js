const { register, login } = require('../services/authService');

const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    const user = await register({ name, email, password, role });
    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
};

const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const data = await login({ email, password });
    res.json(data);
  } catch (err) {
    next(err);
  }
};

module.exports = { registerUser, loginUser };