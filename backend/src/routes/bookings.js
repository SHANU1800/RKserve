const express = require('express');
const router = express.Router();
const { protect } = require('../config/auth');
const {
  createBooking,
  getBookings,
  getBooking,
  updateBookingStatus,
  addReview,
  cancelBooking
} = require('../controllers/bookingController');

router.route('/')
  .post(protect, createBooking)
  .get(protect, getBookings);

router.route('/:id')
  .get(protect, getBooking);

router.put('/:id/status', protect, updateBookingStatus);
router.post('/:id/review', protect, addReview);
router.put('/:id/cancel', protect, cancelBooking);

module.exports = router;
