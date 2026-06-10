const express = require('express');
const router = express.Router();

const isAdmin = require('../middleware/isAdmin');
const {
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
} = require('../controllers/adminController');

router.get('/dashboard', isAdmin, getDashboard);

router.get('/users', isAdmin, getUsersPage);
router.post('/users/:id/approve', isAdmin, approveUserProfile);

router.get('/bookings', isAdmin, getBookingsPage);
router.post('/bookings/:id/approve', isAdmin, approveBooking);
router.post('/bookings/:id/reject', isAdmin, rejectBooking);

router.get('/rooms', isAdmin, getRoomsPage);
router.post('/rooms/create', isAdmin, createRoom);
router.post('/rooms/:id/toggle-availability', isAdmin, toggleRoomAvailability);
router.post('/rooms/:id/delete', isAdmin, deleteRoom);

router.get('/messages', isAdmin, getMessagesPage);
router.post('/messages/:id/read', isAdmin, markMessageAsRead);

module.exports = router;
