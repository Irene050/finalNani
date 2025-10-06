// controllers/authController.js
const { validationResult } = require('express-validator');
const userService = require('../services/userService');
const authService = require('../services/authService');

const jsonOk = (res, data, message='OK') => res.json({ success: true, message, data });
const jsonErr = (res, status=400, error='Error') => res.status(status).json({ success:false, error });

exports.register = async (req,res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return jsonErr(res, 422, errors.array());
  try {
    const user = await userService.registerUser(req.body);
    return jsonOk(res, { id: user._id, username: user.username }, 'User registered');
  } catch (e) { return jsonErr(res, 500, e.message); }
};

exports.login = async (req,res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return jsonErr(res, 422, errors.array());
  try {
    const result = await authService.authenticate(req.body);
    return jsonOk(res, result, 'Authenticated');
  } catch (e) { return jsonErr(res, 401, e.message); }
};
