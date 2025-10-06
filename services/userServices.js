// services/authService.js
const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

exports.authenticate = async ({ username, password }) => {
  // Validate input (optional safety layer)
  if (!username || !password) {
    throw new Error('Username and password are required');
  }

  // Find user by username
  const user = await User.findOne({ username });
  if (!user) {
    throw new Error('Invalid credentials');
  }

  // Compare password using bcrypt
  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) {
    throw new Error('Invalid credentials');
  }

  // Prepare token payload
  const payload = { id: user._id, username: user.username, role: user.role };

  // Sign JWT token
  const token = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '2h' });

  // Return both token and user details
  return {
    success: true,
    message: 'Authentication successful',
    data: {
      token,
      user: payload,
    },
  };
};
