// Transport pricing calculation utility
const calculateTransportPrice = (data) => {
  const {
    baseRate,
    distance,
    duration, // in minutes
    vehicleType = 'standard',
    pickupTime,
    luggageCount = 0,
  } = data;

  let subtotal = baseRate;

  // Duration factor (hourly coefficient)
  const hours = duration / 60;
  const durationFactor = hours * 0.15; // 15% per hour
  subtotal += baseRate * durationFactor;

  // Night surcharge (22:00 to 06:00)
  const hour = new Date(pickupTime).getHours();
  if (hour >= 22 || hour < 6) {
    subtotal *= 1.25; // +25%
  }

  // Weekend surcharge
  const day = new Date(pickupTime).getDay();
  if (day === 0 || day === 6) {
    subtotal *= 1.1; // +10%
  }

  // Seasonal surcharge (July/August and vacation periods)
  const month = new Date(pickupTime).getMonth();
  if (month === 6 || month === 7) {
    subtotal *= 1.15; // +15%
  }

  // Luggage supplement
  const luggageFee = Math.max(0, (luggageCount - 1) * 5);
  subtotal += luggageFee;

  return Math.round(subtotal * 100) / 100;
};

module.exports = {
  calculateTransportPrice,
};
