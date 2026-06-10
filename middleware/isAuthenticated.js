const isAuthenticated = (req, res, next) => {
  if (!req.session.user) {
    req.flash('error_msg', 'Please login first');
    return res.redirect('/auth/login');
  }

  next();
};

module.exports = isAuthenticated;
