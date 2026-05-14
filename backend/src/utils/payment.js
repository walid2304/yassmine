const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY);

// Process Stripe payment
const processStripePayment = async (amount, token, description) => {
  try {
    const charge = await stripe.charges.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'mad', // Moroccan Dirham
      source: token,
      description,
    });

    return {
      success: true,
      transactionId: charge.id,
      status: charge.status,
    };
  } catch (error) {
    return {
      success: false,
      message: error.message,
    };
  }
};

// Process PayPal payment (simplified - would use official SDK)
const processPayPalPayment = async (amount, paymentToken, description) => {
  // This would integrate with PayPal SDK
  // Placeholder for now
  return {
    success: true,
    transactionId: `PPL-${Date.now()}`,
    status: 'completed',
  };
};

// Process CMI payment (Moroccan payment gateway)
const processCMIPayment = async (amount, cardData, description) => {
  // This would integrate with CMI SDK
  // Placeholder for now
  return {
    success: true,
    transactionId: `CMI-${Date.now()}`,
    status: 'completed',
  };
};

module.exports = {
  processStripePayment,
  processPayPalPayment,
  processCMIPayment,
};
