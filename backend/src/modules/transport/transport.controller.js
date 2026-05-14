const Transport = require('./transport.model');
const { calculateTransportPrice } = require('../../utils/pricing');

// Get price estimate
exports.getEstimate = async (req, res) => {
  try {
    const { origin, destination, vehicleType = 'standard', pickupTime, luggageCount = 0 } = req.query;

    // Mock calculation (in real app, would call Google Maps API)
    const baseRates = {
      standard: 50,
      comfort: 75,
      premium: 100,
    };

    const mockDistance = 20; // km
    const mockDuration = 45; // minutes

    const estimatedPrice = calculateTransportPrice({
      baseRate: baseRates[vehicleType] || 50,
      distance: mockDistance,
      duration: mockDuration,
      vehicleType,
      pickupTime: new Date(pickupTime),
      luggageCount: parseInt(luggageCount),
    });

    res.json({
      origin,
      destination,
      vehicleType,
      distance: mockDistance,
      duration: mockDuration,
      estimatedPrice,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Create transport booking
exports.createBooking = async (req, res) => {
  try {
    const { pickupLocation, dropoffLocation, pickupTime, vehicleType, estimatedPrice } = req.body;
    const userId = req.user.id;

    const booking = await Transport.create(
      {
        userId,
        pickupLocation,
        dropoffLocation,
        pickupTime,
        vehicleType,
        estimatedPrice,
      },
      req.db
    );

    res.status(201).json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get booking details
exports.getBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const booking = await Transport.findById(bookingId, req.db);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json(booking);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get user's bookings
exports.getUserBookings = async (req, res) => {
  try {
    const userId = req.user.id;
    const bookings = await Transport.findByUserId(userId, req.db);

    res.json(bookings);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Cancel booking
exports.cancelBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const booking = await Transport.findById(bookingId, req.db);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    // Calculate refund based on cancellation policy
    const refundPercentage = 100; // Full refund for now

    await Transport.updateStatus(bookingId, 'cancelled', req.db);

    res.json({
      bookingId,
      status: 'cancelled',
      refundAmount: (booking.estimatedPrice * refundPercentage) / 100,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get real-time booking status
exports.getBookingStatus = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const booking = await Transport.findById(bookingId, req.db);

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    res.json({
      bookingId,
      status: booking.status,
      updatedAt: booking.updatedAt,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
