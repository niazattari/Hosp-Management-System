const Booking = require('../models/Booking');
const Room = require('../models/Room');
const User = require('../models/User');
const sendEmail = require('../utils/sendEmail');
const generateBookingSlip = require('../utils/generateBookingSlip');

const createBooking = async (req, res) => {
  try {
    const { roomId, paymentMethod, advancePayment, urgentBooking } = req.body;

    const room = await Room.findById(roomId);
    if (!room) {
      req.flash('error_msg', 'Selected room not found');
      return res.redirect('/booking');
    }

    if (!room.availability) {
      req.flash('error_msg', 'This room is not available');
      return res.redirect('/booking');
    }

    const user = await User.findById(req.session.user.id);
    if (!user) {
      req.flash('error_msg', 'User not found');
      return res.redirect('/auth/login');
    }

    const advance = Number(advancePayment) || 0;

    let paymentStatus = 'pending';
    if (advance > 0 && advance < room.price) {
      paymentStatus = 'partial';
    } else if (advance >= room.price) {
      paymentStatus = 'paid';
    }

    const booking = await Booking.create({
      userId: req.session.user.id,
      roomId: room._id,
      roomType: room.type,
      facilities: room.facilities,
      price: room.price,
      paymentMethod,
      paymentStatus,
      advancePayment: advance,
      urgentBooking: urgentBooking === 'on',
      status: 'active',
      approvalStatus: 'pending'
    });

    try {
      await sendEmail({
        to: user.email,
        subject: 'Booking Request Submitted',
        html: `
          <h2>Booking Request Submitted</h2>
          <p>Dear ${user.name},</p>
          <p>Your hostel booking request has been submitted successfully.</p>
          <p><strong>Room Type:</strong> ${room.type}</p>
          <p><strong>Price:</strong> Rs. ${room.price}</p>
          <p><strong>Payment Method:</strong> ${paymentMethod}</p>
          <p><strong>Advance Payment:</strong> Rs. ${advance}</p>
          <p><strong>Status:</strong> Pending Admin Approval</p>
          <p>Thank you for choosing our hostel.</p>
        `
      });
    } catch (emailError) {
      console.error('Booking email error:', emailError.message);
    }

    req.flash('success_msg', 'Room booked successfully');
    res.redirect('/booking/my-bookings');
  } catch (error) {
    console.error('Create booking error:', error.message);
    req.flash('error_msg', 'Booking failed');
    res.redirect('/booking');
  }
};

const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ userId: req.session.user.id })
      .populate('roomId')
      .sort({ createdAt: -1 })
      .lean();

    res.render('user/booking-details', {
      title: 'My Bookings',
      bookings
    });
  } catch (error) {
    console.error('My bookings error:', error.message);
    req.flash('error_msg', 'Unable to load booking details');
    res.redirect('/user/profile');
  }
};

const downloadBookingSlip = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      userId: req.session.user.id
    })
      .populate('userId')
      .lean();

    if (!booking) {
      req.flash('error_msg', 'Booking not found');
      return res.redirect('/booking/my-bookings');
    }

    generateBookingSlip(booking, res);
  } catch (error) {
    console.error('Download slip error:', error.message);
    req.flash('error_msg', 'Could not generate booking slip');
    res.redirect('/booking/my-bookings');
  }
};

const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findOne({
      _id: req.params.id,
      userId: req.session.user.id
    });

    if (!booking) {
      req.flash('error_msg', 'Booking not found');
      return res.redirect('/booking/my-bookings');
    }

    if (booking.approvalStatus === 'approved') {
      req.flash('error_msg', 'Approved bookings cannot be cancelled from user panel');
      return res.redirect('/booking/my-bookings');
    }

    booking.status = 'cancelled';
    booking.approvalStatus = 'rejected';
    await booking.save();

    req.flash('success_msg', 'Booking cancelled successfully');
    res.redirect('/booking/my-bookings');
  } catch (error) {
    console.error('Cancel booking error:', error.message);
    req.flash('error_msg', 'Could not cancel booking');
    res.redirect('/booking/my-bookings');
  }
};


module.exports = {
  createBooking,
  getMyBookings,
  downloadBookingSlip,
  cancelBooking
};

