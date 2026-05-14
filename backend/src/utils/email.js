// Email Verification Utility
const crypto = require('crypto');

const generateVerificationToken = (email) => {
  return crypto.createHash('sha256').update(email + Date.now()).digest('hex');
};

const generateResetToken = (email) => {
  return crypto.randomBytes(32).toString('hex');
};

const sendVerificationEmail = async (email, token) => {
  // SendGrid integration
  const verificationLink = `${process.env.FRONTEND_URL}/verify-email?token=${token}`;
  
  try {
    // Simulated email sending - in production use SendGrid
    console.log(`Verification email sent to ${email}`);
    console.log(`Link: ${verificationLink}`);
    return true;
  } catch (error) {
    console.error('Error sending verification email:', error);
    return false;
  }
};

const sendPasswordResetEmail = async (email, token) => {
  const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${token}`;
  
  try {
    console.log(`Password reset email sent to ${email}`);
    console.log(`Link: ${resetLink}`);
    return true;
  } catch (error) {
    console.error('Error sending reset email:', error);
    return false;
  }
};

module.exports = {
  generateVerificationToken,
  generateResetToken,
  sendVerificationEmail,
  sendPasswordResetEmail,
};
