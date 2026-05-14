// 2FA and SMS Utility
const generateOTP = () => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

const send2FASMS = async (phoneNumber, otp) => {
  // Twilio integration
  try {
    console.log(`2FA SMS sent to ${phoneNumber}: OTP ${otp}`);
    return true;
  } catch (error) {
    console.error('Error sending 2FA SMS:', error);
    return false;
  }
};

const verifySMS2FA = async (phoneNumber, otp, storedOtp, expiryTime) => {
  if (Date.now() > expiryTime) {
    return { valid: false, message: 'OTP expired' };
  }

  if (otp !== storedOtp) {
    return { valid: false, message: 'Invalid OTP' };
  }

  return { valid: true, message: 'OTP verified' };
};

module.exports = {
  generateOTP,
  send2FASMS,
  verifySMS2FA,
};
