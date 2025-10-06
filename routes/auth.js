// routes/auth.js
const express = require('express');
const router = express.Router();
const { registerRules, loginRules } = require('../validators/authValidators');
const { register, login } = require('../controllers/authController');

router.post('/register', registerRules, register);
router.post('/login', loginRules, login);

module.exports = router;

// in server.js
const authRoutes = require('./routes/auth');
app.use('/api', authRoutes);
