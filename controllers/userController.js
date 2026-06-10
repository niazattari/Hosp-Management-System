const User = require('../models/User');
const Booking = require('../models/Booking');

const getProfilePage = async (req, res) => {
  try {
    const user = await User.findById(req.session.user.id).lean();
    const bookings = await Booking.find({ userId: req.session.user.id })
      .populate('roomId')
      .sort({ createdAt: -1 })
      .lean();

    res.render('user/profile', {
      title: 'My Profile',
      user,
      bookings
    });
  } catch (error) {
    console.error('Profile page error:', error.message);
    req.flash('error_msg', 'Unable to load profile');
    res.redirect('/');
  }
};

const updateProfile = async (req, res) => {
  try {
    const {
      name,
      fatherName,
      cnic,
      phone,
      address,
      city,
      country
    } = req.body;

    await User.findByIdAndUpdate(req.session.user.id, {
      name,
      fatherName,
      cnic,
      phone,
      address,
      city,
      country,
      profileApproved: false
    });

    req.session.user.name = name;

    req.flash(
      'success_msg',
      'Profile updated successfully and sent for admin approval'
    );
    res.redirect('/user/profile');
  } catch (error) {
    console.error('Update profile error:', error.message);
    req.flash('error_msg', 'Profile update failed');
    res.redirect('/user/profile');
  }
};

module.exports = {
  getProfilePage,
  updateProfile
};
