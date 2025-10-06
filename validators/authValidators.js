// validators/authValidators.js
const { body } = require('express-validator');

exports.registerRules = [
  body('username').notEmpty().withMessage('username is required'),
  body('password').isLength({ min: 6 }).withMessage('password must be >= 6 chars')
];

exports.loginRules = [
  body('username').notEmpty().withMessage('username is required'),
  body('password').isLength({ min: 6 }).withMessage('password must be >= 6 chars')
];
