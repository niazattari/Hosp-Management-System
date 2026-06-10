const { body, validationResult } = require('express-validator');

const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);

  if (!errors.isEmpty()) {
    req.flash('error_msg', errors.array()[0].msg);
    return res.redirect('back');
  }

  next();
};

const validateRegisterInput = [
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('username')
    .trim()
    .isLength({ min: 3 })
    .withMessage('Username must be at least 3 characters long'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long'),
  handleValidationErrors
];

const validateLoginInput = [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required'),
  handleValidationErrors
];

const validateBookingInput = [
  body('roomId').notEmpty().withMessage('Room is required'),
  body('paymentMethod')
    .isIn(['cash', 'bank', 'easypaisa', 'jazzcash', 'card'])
    .withMessage('Invalid payment method'),
  body('advancePayment')
    .optional({ checkFalsy: true })
    .isFloat({ min: 0 })
    .withMessage('Advance payment cannot be negative'),
  handleValidationErrors
];

module.exports = {
  validateRegisterInput,
  validateLoginInput,
  validateBookingInput
};
