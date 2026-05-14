const express = require('express');
const router = express.Router();
const rentalController = require('./rental.controller');

// Get available vehicles
router.get('/vehicles', rentalController.getAvailableVehicles);

// Create rental
router.post('/booking', rentalController.createRental);

// Get rental details
router.get('/booking/:rentalId', rentalController.getRental);

// Cancel rental
router.put('/booking/:rentalId/cancel', rentalController.cancelRental);

// Get user rentals
router.get('/bookings', rentalController.getUserRentals);

module.exports = router;
