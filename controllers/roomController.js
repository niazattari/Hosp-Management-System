const Room = require('../models/Room');

const getBookingPage = async (req, res) => {
  try {
    const rooms = await Room.find({ availability: true }).lean();

    res.render('user/booking', {
      title: 'Book a Room',
      rooms
    });
  } catch (error) {
    console.error('Booking page error:', error);
    req.flash('error_msg', 'Unable to load rooms');
    res.redirect('/');
  }
};

module.exports = {
  getBookingPage
};
