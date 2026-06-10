const User = require('../models/User');
const Room = require('../models/Room');
const Booking = require('../models/Booking');
const Message = require('../models/Message');
const Review = require('../models/Review');

const getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalRooms = await Room.countDocuments();
    const totalBookings = await Booking.countDocuments();
    const pendingBookings = await Booking.countDocuments({ approvalStatus: 'pending' });
    const pendingProfiles = await User.countDocuments({ profileApproved: false });
    const unreadMessages = await Message.countDocuments({ status: 'unread' });
    const totalReviews = await Review.countDocuments();

    const recentBookings = await Booking.find()
      .populate('userId')
      .populate('roomId')
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    res.render('admin/dashboard', {
      title: 'Admin Dashboard',
      stats: {
        totalUsers,
        totalRooms,
        totalBookings,
        pendingBookings,
        pendingProfiles,
        unreadMessages,
        totalReviews
      },
      recentBookings: recentBookings || [],
      chartData: {
        labels: ['Users', 'Rooms', 'Bookings', 'Pending', 'Messages', 'Reviews'],
        values: [
          totalUsers,
          totalRooms,
          totalBookings,
          pendingBookings,
          unreadMessages,
          totalReviews
        ]
      }
    });
  } catch (error) {
    console.error('Dashboard error:', error.message);
    req.flash('error_msg', 'Unable to load admin dashboard');
    res.redirect('/');
  }
};

const getUsersPage = async (req, res) => {
  try {
    const users = await User.find().sort({ createdAt: -1 }).lean();

    res.render('admin/users', {
      title: 'Manage Users',
      users
    });
  } catch (error) {
    console.error('Users page error:', error.message);
    req.flash('error_msg', 'Unable to load users');
    res.redirect('/admin/dashboard');
  }
};

const approveUserProfile = async (req, res) => {
  try {
    await User.findByIdAndUpdate(req.params.id, {
      profileApproved: true
    });

    req.flash('success_msg', 'User profile approved successfully');
    res.redirect('/admin/users');
  } catch (error) {
    console.error('Approve user profile error:', error.message);
    req.flash('error_msg', 'Could not approve user profile');
    res.redirect('/admin/users');
  }
};

const getBookingsPage = async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate('userId')
      .populate('roomId')
      .sort({ createdAt: -1 })
      .lean();

    res.render('admin/bookings', {
      title: 'Manage Bookings',
      bookings
    });
  } catch (error) {
    console.error('Bookings page error:', error.message);
    req.flash('error_msg', 'Unable to load bookings');
    res.redirect('/admin/dashboard');
  }
};

const approveBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      req.flash('error_msg', 'Booking not found');
      return res.redirect('/admin/bookings');
    }

    booking.approvalStatus = 'approved';
    booking.status = 'active';
    await booking.save();

    await Room.findByIdAndUpdate(booking.roomId, {
      availability: false
    });

    req.flash('success_msg', 'Booking approved successfully');
    res.redirect('/admin/bookings');
  } catch (error) {
    console.error('Approve booking error:', error.message);
    req.flash('error_msg', 'Could not approve booking');
    res.redirect('/admin/bookings');
  }
};




const rejectBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      req.flash('error_msg', 'Booking not found');
      return res.redirect('/admin/bookings');
    }

    booking.approvalStatus = 'rejected';
    booking.status = 'cancelled';
    await booking.save();

    req.flash('success_msg', 'Booking rejected successfully');
    res.redirect('/admin/bookings');
  } catch (error) {
    console.error('Reject booking error:', error.message);
    req.flash('error_msg', 'Could not reject booking');
    res.redirect('/admin/bookings');
  }
};


const getRoomsPage = async (req, res) => {
  try {
    const rooms = await Room.find().sort({ createdAt: -1 }).lean();

    res.render('admin/rooms', {
      title: 'Manage Rooms',
      rooms
    });
  } catch (error) {
    console.error('Rooms page error:', error.message);
    req.flash('error_msg', 'Unable to load rooms');
    res.redirect('/admin/dashboard');
  }
};

const createRoom = async (req, res) => {
  try {
    const { type, price, facilities, availability, image } = req.body;

    const roomFacilities = facilities
      ? facilities.split(',').map(item => item.trim()).filter(Boolean)
      : [];

    await Room.create({
      type,
      price,
      facilities: roomFacilities,
      availability: availability === 'true',
      image: image || 'default-room.jpg'
    });

    req.flash('success_msg', 'Room created successfully');
    res.redirect('/admin/rooms');
  } catch (error) {
    console.error('Create room error:', error.message);
    req.flash('error_msg', 'Could not create room');
    res.redirect('/admin/rooms');
  }
};

const deleteRoom = async (req, res) => {
  try {
    await Room.findByIdAndDelete(req.params.id);

    req.flash('success_msg', 'Room deleted successfully');
    res.redirect('/admin/rooms');
  } catch (error) {
    console.error('Delete room error:', error.message);
    req.flash('error_msg', 'Could not delete room');
    res.redirect('/admin/rooms');
  }
};


const toggleRoomAvailability = async (req, res) => {
  try {
    const room = await Room.findById(req.params.id);

    if (!room) {
      req.flash('error_msg', 'Room not found');
      return res.redirect('/admin/rooms');
    }

    room.availability = !room.availability;
    await room.save();

    req.flash('success_msg', 'Room availability updated');
    res.redirect('/admin/rooms');
  } catch (error) {
    console.error('Toggle room availability error:', error.message);
    req.flash('error_msg', 'Could not update room availability');
    res.redirect('/admin/rooms');
  }
};
const getMessagesPage = async (req, res) => {
  try {
    const messages = await Message.find()
      .sort({ createdAt: -1 })
      .lean();

    res.render('admin/messages', {
      title: 'Communication Panel',
      messages
    });
  } catch (error) {
    console.error('Messages page error:', error.message);
    req.flash('error_msg', 'Unable to load messages');
    res.redirect('/admin/dashboard');
  }
};

const markMessageAsRead = async (req, res) => {
  try {
    await Message.findByIdAndUpdate(req.params.id, {
      status: 'read'
    });

    req.flash('success_msg', 'Message marked as read');
    res.redirect('/admin/messages');
  } catch (error) {
    console.error('Mark message error:', error.message);
    req.flash('error_msg', 'Could not update message status');
    res.redirect('/admin/messages');
  }
};


module.exports = {
  getDashboard,
  getUsersPage,
  approveUserProfile,
  getBookingsPage,
  approveBooking,
  rejectBooking,
  getRoomsPage,
  createRoom,
  toggleRoomAvailability,
  getMessagesPage,
  markMessageAsRead,
  deleteRoom
};


