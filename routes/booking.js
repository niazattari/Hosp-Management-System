const express = require('express');
const router = express.Router();

const { getBookingPage } = require('../controllers/roomController');
const {
  createBooking,
  getMyBookings,
  downloadBookingSlip,
  cancelBooking
} = require('../controllers/bookingController');


const isAuthenticated = require('../middleware/isAuthenticated');
const { validateBookingInput } = require('../middleware/validators');

router.get('/', isAuthenticated, getBookingPage);
router.post('/create', isAuthenticated, validateBookingInput, createBooking);
router.get('/my-bookings', isAuthenticated, getMyBookings);
router.get('/slip/:id', isAuthenticated, downloadBookingSlip);
router.post('/cancel/:id', isAuthenticated, cancelBooking);

module.exports = router;
