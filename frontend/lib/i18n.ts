// Internationalization utilities
const translations = {
  en: {
    welcome: 'Welcome to Tourism Platform',
    bookingConfirmation: 'Your booking has been confirmed',
    paymentSuccess: 'Payment successful',
    bookNow: 'Book Now',
    explore: 'Explore',
    support: 'Support',
    account: 'Account',
    transport: 'Transport',
    catalog: 'Catalog',
    pricing: 'Pricing',
    features: 'Features',
  },
  fr: {
    welcome: 'Bienvenue sur la plateforme touristique',
    bookingConfirmation: 'Votre réservation a été confirmée',
    paymentSuccess: 'Paiement réussi',
    bookNow: 'Réserver',
    explore: 'Explorer',
    support: 'Aide',
    account: 'Compte',
    transport: 'Transport',
    catalog: 'Catalogue',
    pricing: 'Prix',
    features: 'Fonctionnalités',
  },
} as const;

type Language = keyof typeof translations;
type TranslationKey = keyof typeof translations.en;

const isLanguage = (lang: string): lang is Language => lang in translations;

export const useTranslation = (lang: string = 'en') => {
  const activeLanguage: Language = isLanguage(lang) ? lang : 'en';

  const t = (key: string) => {
    if (key in translations.en) {
      const translationKey = key as TranslationKey;
      return translations[activeLanguage][translationKey] || translations.en[translationKey];
    }

    return key;
  };

  return { t };
};

export const supportedLanguages = ['en', 'fr'];
