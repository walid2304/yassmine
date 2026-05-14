// Internationalization utilities
const translations = {
  en: {
    welcome: 'Welcome to Tourism Platform',
    bookingConfirmation: 'Your booking has been confirmed',
    paymentSuccess: 'Payment successful',
    invalidEmail: 'Invalid email address',
    userNotFound: 'User not found',
    unauthorized: 'Unauthorized access',
    error: 'An error occurred',
  },
  fr: {
    welcome: 'Bienvenue sur la plateforme touristique',
    bookingConfirmation: 'Votre réservation a été confirmée',
    paymentSuccess: 'Paiement réussi',
    invalidEmail: 'Adresse e-mail invalide',
    userNotFound: 'Utilisateur non trouvé',
    unauthorized: 'Accès non autorisé',
    error: 'Une erreur est survenue',
  },
};

// Get translated message
const t = (key, language = 'en') => {
  return translations[language]?.[key] || translations['en'][key] || key;
};

// Get user's preferred language
const getUserLanguage = (user) => {
  return user?.preferredLanguage || 'en';
};

module.exports = {
  translations,
  t,
  getUserLanguage,
};
