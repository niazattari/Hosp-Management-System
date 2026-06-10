const sendEmail = require('../utils/sendEmail');
const bcrypt = require('bcrypt');
const crypto = require('crypto');
const User = require('../models/User');

const getRegisterPage = (req, res) => {
  res.render('user/register', {
    title: 'Register'
  });
};

const getLoginPage = (req, res) => {
  res.render('user/login', {
    title: 'Login'
  });
};

const registerUser = async (req, res) => {
  try {
    const {
      name,
      fatherName,
      cnic,
      phone,
      address,
      city,
      country,
      email,
      username,
      password
    } = req.body;

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      req.flash('error_msg', 'Email already exists');
      return res.redirect('/auth/register');
    }

    const existingUsername = await User.findOne({ username });
    if (existingUsername) {
      req.flash('error_msg', 'Username already exists');
      return res.redirect('/auth/register');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await User.create({
      name,
      fatherName,
      cnic,
      phone,
      address,
      city,
      country,
      email,
      username,
      password: hashedPassword
    });

    req.flash('success_msg', 'Registration successful. Please login.');
    res.redirect('/auth/login');
  } catch (error) {
    console.error('Register error:', error.message);
    req.flash('error_msg', 'Registration failed');
    res.redirect('/auth/register');
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      req.flash('error_msg', 'Invalid email or password');
      return res.redirect('/auth/login');
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      req.flash('error_msg', 'Invalid email or password');
      return res.redirect('/auth/login');
    }

      req.session.user = {
      id: user._id,
      name: user.name,
      email: user.email,
      username: user.username,
      role: user.role,
      profileApproved: user.profileApproved
    };

      req.session.save((err) => {
        if (err) {
          console.error('Session save error:', err.message);
          req.flash('error_msg', 'Login failed due to session error');
          return res.redirect('/auth/login');
        }

        req.flash('success_msg', 'Login successful');

        if (user.role === 'admin') {
          return res.redirect('/admin/dashboard');
        }

        return res.redirect('/user/profile');
    }); 
  } catch (error) {
    console.error('Login error:', error.message);
    req.flash('error_msg', 'Login failed');
    res.redirect('/auth/login');
  }
};

const logoutUser = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      req.flash('error_msg', 'Logout failed');
      return res.redirect('/');
    }

    res.clearCookie('connect.sid');
    req.flash('success_msg', 'Logged out successfully');
    res.redirect('/auth/login');
  });
};

const getForgotPasswordPage = (req, res) => {
  res.render('user/forgot-password', {
    title: 'Forgot Password'
  });
};

const postForgotPassword = async (req, res) => {
  try {
    const { email } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      req.flash('error_msg', 'No account found with that email');
      return res.redirect('/auth/forgot-password');
    }

    const resetToken = crypto.randomBytes(32).toString('hex');

    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = Date.now() + 1000 * 60 * 30;
    await user.save();

    const resetLink = `${process.env.BASE_URL}/auth/reset-password/${resetToken}`;

    try {
      await sendEmail({
        to: user.email,
        subject: 'Password Reset Request',
        html: `
          <h2>Password Reset</h2>
          <p>Dear ${user.name},</p>
          <p>You requested a password reset.</p>
          <p>Click the link below to reset your password:</p>
          <p><a href="${resetLink}">${resetLink}</a></p>
          <p>This link will expire in 30 minutes.</p>
        `
      });
    } catch (emailError) {
      console.error('Reset email error:', emailError.message);
      req.flash('error_msg', 'Could not send reset email');
      return res.redirect('/auth/forgot-password');
    }

    req.flash('success_msg', 'Password reset link sent to your email');
    res.redirect('/auth/login');
  } catch (error) {
    console.error('Forgot password error:', error.message);
    req.flash('error_msg', 'Could not process forgot password request');
    res.redirect('/auth/forgot-password');
  }
};


const getResetPasswordPage = (req, res) => {
  res.render('user/reset-password', {
    title: 'Reset Password',
    token: req.params.token
  });
};

const postResetPassword = async (req, res) => {
  try {
    const { token } = req.params;
    const { password, confirmPassword } = req.body;

    if (password !== confirmPassword) {
      req.flash('error_msg', 'Passwords do not match');
      return res.redirect(`/auth/reset-password/${token}`);
    }

    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() }
    });

    if (!user) {
      req.flash('error_msg', 'Invalid or expired reset token');
      return res.redirect('/auth/forgot-password');
    }

    user.password = await bcrypt.hash(password, 10);
    user.resetPasswordToken = null;
    user.resetPasswordExpires = null;

    await user.save();

    req.flash('success_msg', 'Password reset successful. Please login.');
    res.redirect('/auth/login');
  } catch (error) {
    console.error('Reset password error:', error.message);
    req.flash('error_msg', 'Password reset failed');
    res.redirect('/auth/forgot-password');
  }
};

module.exports = {
  getRegisterPage,
  getLoginPage,
  registerUser,
  loginUser,
  logoutUser,
  getForgotPasswordPage,
  postForgotPassword,
  getResetPasswordPage,
  postResetPassword
};
