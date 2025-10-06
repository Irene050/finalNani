// services/userService.js
const User = require('../models/User');
const bcrypt = require('bcrypt');

exports.registerUser = async ({ username, password, role }) => {
  const salt = await bcrypt.genSalt(10);
  const hash = await bcrypt.hash(password, salt);
  const user = await User.create({ username, password: hash, role });
  return user;
};
