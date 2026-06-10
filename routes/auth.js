const express = require('express');
const router = express.Router();
const { authLimiter } = require('../middleware/rateLimiter');

const {
  getRegisterPage,
  getLoginPage,
  registerUser,
  loginUser,
  logoutUser,
  getForgotPasswordPage,
  postForgotPassword,
  getResetPasswordPage,
  postResetPassword
} = require('../controllers/authController');

const {
  validateRegisterInput,
  validateLoginInput
} = require('../middleware/validators');

router.get('/register', getRegisterPage);
router.post('/register', validateRegisterInput, registerUser);

router.get('/login', getLoginPage);
router.post('/login', validateLoginInput, loginUser);

router.get('/logout', logoutUser);

router.get('/forgot-password', getForgotPasswordPage);
router.post('/forgot-password', postForgotPassword);

router.get('/reset-password/:token', getResetPasswordPage);
router.post('/reset-password/:token', postResetPassword);


router.post('/login', authLimiter, validateLoginInput, loginUser);
router.post('/forgot-password', authLimiter, postForgotPassword);

router.post('/register', authLimiter, validateRegisterInput, registerUser);

module.exports = router;
