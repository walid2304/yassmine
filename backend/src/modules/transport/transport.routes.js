const express = require('express');
const router = express.Router();
const controller = require('./transport.controller');
const { verifyToken } = require('../../middleware/auth');

// Public routes
router.get('/estimate', controller.getEstimate);

// Protected routes
router.post('/booking', verifyToken, controller.createBooking);
router.get('/booking/:bookingId', verifyToken, controller.getBooking);
router.get('/bookings', verifyToken, controller.getUserBookings);
router.put('/booking/:bookingId/cancel', verifyToken, controller.cancelBooking);
router.get('/booking/:bookingId/status', verifyToken, controller.getBookingStatus);

module.exports = router;
