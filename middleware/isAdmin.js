const isAdmin = (req, res, next) => {
  if (!req.session.user) {
    req.flash('error_msg', 'Please login first');
    return res.redirect('/auth/login');
  }

  if (req.session.user.role !== 'admin') {
    req.flash('error_msg', 'Access denied');
    return res.redirect('/');
  }

  next();
};

module.exports = isAdmin;
