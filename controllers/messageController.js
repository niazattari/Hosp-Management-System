const Message = require('../models/Message');

const submitContactMessage = async (req, res) => {
  try {
    const { name, email, message } = req.body;

    if (!name || !email || !message) {
      req.flash('error_msg', 'All contact form fields are required');
      return res.redirect('/contact');
    }

    await Message.create({
      userId: req.session.user ? req.session.user.id : null,
      name,
      email,
      message,
      status: 'unread'
    });

    req.flash('success_msg', 'Your message has been sent successfully');
    res.redirect('/contact');
  } catch (error) {
    console.error('Submit message error:', error.message);
    req.flash('error_msg', 'Could not send your message');
    res.redirect('/contact');
  }
};

module.exports = {
  submitContactMessage
};
