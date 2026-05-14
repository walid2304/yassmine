'use client';

import { type ChangeEvent, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { getUserData, setUserData } from '@/lib/auth';
import { usersApi } from '@/lib/api';

type ProfileState = {
  firstName: string;
  lastName: string;
  email: string;
  preferredLanguage: string;
  role?: string;
  createdAt?: string;
};

type Booking = {
  id: number;
  pickupLocation?: string;
  dropoffLocation?: string;
  pickupTime?: string;
  vehicleType?: string;
  status: string;
  amount?: number;
  paymentStatus?: string;
  createdAt?: string;
};

type Invoice = {
  id: number;
  bookingId?: number;
  amount: number;
  paymentMethod?: string;
  transactionId?: string;
  status: string;
  createdAt?: string;
};

type PreferenceState = {
  preferredLanguage: string;
  emailNotifications: boolean;
  smsNotifications: boolean;
};

const emptyProfile: ProfileState = {
  firstName: '',
  lastName: '',
  email: '',
  preferredLanguage: 'en',
};

const emptyPreferences: PreferenceState = {
  preferredLanguage: 'en',
  emailNotifications: true,
  smsNotifications: false,
};

const formatMoney = (value?: number) =>
  new Intl.NumberFormat('fr-MA', {
    style: 'currency',
    currency: 'MAD',
    maximumFractionDigits: 0,
  }).format(Number(value || 0));

const formatDate = (value?: string) => {
  if (!value) {
    return 'N/A';
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return 'N/A';
  }

  return new Intl.DateTimeFormat('fr-MA', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

export default function Account() {
  const router = useRouter();
  const [initialUser] = useState(() => getUserData());
  const [activeTab, setActiveTab] = useState('profile');
  const [profile, setProfile] = useState<ProfileState>({
    ...emptyProfile,
    firstName: String(initialUser?.firstName || ''),
    lastName: String(initialUser?.lastName || ''),
    email: String(initialUser?.email || ''),
    preferredLanguage: String(initialUser?.preferredLanguage || 'en'),
    role: initialUser?.role ? String(initialUser.role) : undefined,
  });
  const [preferences, setPreferences] =
    useState<PreferenceState>(emptyPreferences);
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingProfile, setSavingProfile] = useState(false);
  const [savingPreferences, setSavingPreferences] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('authToken');

    if (!token) {
      router.push('/auth/login');
      return;
    }

    const loadAccountData = async () => {
      try {
        setLoading(true);
        setError('');

        const [profileResponse, bookingsResponse, invoicesResponse, preferencesResponse] =
          await Promise.all([
            usersApi.getProfile(),
            usersApi.getBookings(),
            usersApi.getInvoices(),
            usersApi.getPreferences(),
          ]);

        setProfile({
          firstName: profileResponse.firstName || '',
          lastName: profileResponse.lastName || '',
          email: profileResponse.email || '',
          preferredLanguage: profileResponse.preferredLanguage || 'en',
          role: profileResponse.role || '',
          createdAt: profileResponse.createdAt,
        });

        setPreferences({
          preferredLanguage: preferencesResponse.preferredLanguage || 'en',
          emailNotifications:
            preferencesResponse.emailNotifications !== undefined
              ? Boolean(preferencesResponse.emailNotifications)
              : true,
          smsNotifications:
            preferencesResponse.smsNotifications !== undefined
              ? Boolean(preferencesResponse.smsNotifications)
              : false,
        });

        setBookings(Array.isArray(bookingsResponse) ? bookingsResponse : []);
        setInvoices(Array.isArray(invoicesResponse) ? invoicesResponse : []);

        setUserData({
          ...initialUser,
          ...profileResponse,
        });
      } catch (loadError) {
        setError(
          loadError instanceof Error
            ? loadError.message
            : 'Impossible de charger votre compte.'
        );
      } finally {
        setLoading(false);
      }
    };

    loadAccountData();
  }, [initialUser, router]);

  const handleProfileInputChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  const handlePreferenceToggle = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setPreferences((prev) => ({ ...prev, [name]: checked }));
  };

  const handlePreferenceLanguageChange = (
    e: ChangeEvent<HTMLSelectElement>
  ) => {
    const { value } = e.target;
    setPreferences((prev) => ({ ...prev, preferredLanguage: value }));
    setProfile((prev) => ({ ...prev, preferredLanguage: value }));
  };

  const handleSaveProfile = async () => {
    try {
      setSavingProfile(true);
      setError('');
      setSuccessMessage('');

      const updatedProfile = await usersApi.updateProfile({
        firstName: profile.firstName,
        lastName: profile.lastName,
        preferredLanguage: profile.preferredLanguage,
      });

      setProfile((prev) => ({
        ...prev,
        firstName: updatedProfile.firstName || '',
        lastName: updatedProfile.lastName || '',
        preferredLanguage: updatedProfile.preferredLanguage || 'en',
      }));

      setUserData({
        ...getUserData(),
        ...updatedProfile,
        email: profile.email,
      });

      setSuccessMessage('Profil mis a jour avec succes.');
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : 'Impossible de sauvegarder le profil.'
      );
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSavePreferences = async () => {
    try {
      setSavingPreferences(true);
      setError('');
      setSuccessMessage('');

      const updatedPreferences = await usersApi.updatePreferences({
        preferredLanguage: preferences.preferredLanguage,
        notificationPreferences: {
          emailNotifications: preferences.emailNotifications,
          smsNotifications: preferences.smsNotifications,
        },
      });

      setPreferences({
        preferredLanguage: updatedPreferences.preferredLanguage || 'en',
        emailNotifications:
          updatedPreferences.emailNotifications !== undefined
            ? Boolean(updatedPreferences.emailNotifications)
            : preferences.emailNotifications,
        smsNotifications:
          updatedPreferences.smsNotifications !== undefined
            ? Boolean(updatedPreferences.smsNotifications)
            : preferences.smsNotifications,
      });

      setProfile((prev) => ({
        ...prev,
        preferredLanguage: updatedPreferences.preferredLanguage || 'en',
      }));

      setUserData({
        ...getUserData(),
        preferredLanguage: updatedPreferences.preferredLanguage || 'en',
      });

      setSuccessMessage('Preferences mises a jour avec succes.');
    } catch (saveError) {
      setError(
        saveError instanceof Error
          ? saveError.message
          : 'Impossible de sauvegarder les preferences.'
      );
    } finally {
      setSavingPreferences(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4">
          <Link href="/" className="font-semibold text-blue-600">
            Retour a l&apos;accueil
          </Link>
          <div className="text-sm text-slate-500">
            {profile.email || 'Compte utilisateur'}
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-12">
        {error && (
          <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            {error}
          </div>
        )}

        {successMessage && (
          <div className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {successMessage}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <div className="space-y-2 rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200">
              {['profile', 'bookings', 'payments', 'preferences'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full rounded-xl px-4 py-3 text-left font-medium capitalize transition-colors ${
                    activeTab === tab
                      ? 'bg-blue-600 text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <h2 className="mb-6 text-3xl font-bold text-slate-900">
                  Mon profil
                </h2>

                {loading ? (
                  <p className="text-slate-500">Chargement du profil...</p>
                ) : (
                  <div className="space-y-5">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Prenom
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        value={profile.firstName}
                        onChange={handleProfileInputChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Nom
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        value={profile.lastName}
                        onChange={handleProfileInputChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Email
                      </label>
                      <input
                        type="email"
                        value={profile.email}
                        disabled
                        className="w-full rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-slate-500"
                      />
                    </div>
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Langue preferee
                      </label>
                      <select
                        name="preferredLanguage"
                        value={profile.preferredLanguage}
                        onChange={handleProfileInputChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500"
                      >
                        <option value="fr">Francais</option>
                        <option value="en">English</option>
                      </select>
                    </div>
                    <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-500">
                      <span>Compte cree le</span>
                      <strong className="text-slate-700">
                        {formatDate(profile.createdAt)}
                      </strong>
                    </div>
                    <button
                      onClick={handleSaveProfile}
                      disabled={savingProfile}
                      className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:bg-slate-400"
                    >
                      {savingProfile ? 'Sauvegarde...' : 'Enregistrer les modifications'}
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'bookings' && (
              <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <h2 className="mb-6 text-3xl font-bold text-slate-900">
                  Mes reservations
                </h2>
                {loading ? (
                  <p className="text-slate-500">Chargement des reservations...</p>
                ) : bookings.length === 0 ? (
                  <p className="text-slate-500">Aucune reservation trouvee.</p>
                ) : (
                  <div className="space-y-4">
                    {bookings.map((booking) => (
                      <div
                        key={booking.id}
                        className="rounded-2xl border border-slate-200 p-4"
                      >
                        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                          <div>
                            <p className="font-semibold text-slate-900">
                              Reservation #{booking.id}
                            </p>
                            <p className="text-sm text-slate-600">
                              {(booking.pickupLocation || 'Depart inconnu') +
                                ' -> ' +
                                (booking.dropoffLocation || 'Destination inconnue')}
                            </p>
                            <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">
                              {booking.vehicleType || 'transport'} | {formatDate(booking.pickupTime || booking.createdAt)}
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-slate-900">
                              {formatMoney(booking.amount)}
                            </p>
                            <p className="text-sm text-slate-500">
                              Statut: {booking.status}
                            </p>
                            <p className="text-sm text-slate-500">
                              Paiement: {booking.paymentStatus || 'non renseigne'}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'payments' && (
              <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <h2 className="mb-6 text-3xl font-bold text-slate-900">
                  Historique de paiement
                </h2>
                {loading ? (
                  <p className="text-slate-500">Chargement des paiements...</p>
                ) : invoices.length === 0 ? (
                  <p className="text-slate-500">Aucun paiement trouve.</p>
                ) : (
                  <div className="space-y-4">
                    {invoices.map((invoice) => (
                      <div
                        key={invoice.id}
                        className="flex flex-col gap-3 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between"
                      >
                        <div>
                          <p className="font-semibold text-slate-900">
                            Facture #{invoice.id}
                          </p>
                          <p className="text-sm text-slate-600">
                            Reservation #{invoice.bookingId || 'N/A'}
                          </p>
                          <p className="mt-1 text-xs uppercase tracking-wide text-slate-400">
                            {invoice.paymentMethod || 'methode inconnue'} | {formatDate(invoice.createdAt)}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-slate-900">
                            {formatMoney(invoice.amount)}
                          </p>
                          <p className="text-sm text-slate-500">
                            Statut: {invoice.status}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === 'preferences' && (
              <div className="rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
                <h2 className="mb-6 text-3xl font-bold text-slate-900">
                  Preferences
                </h2>
                {loading ? (
                  <p className="text-slate-500">Chargement des preferences...</p>
                ) : (
                  <div className="space-y-5">
                    <div>
                      <label className="mb-2 block text-sm font-semibold text-slate-700">
                        Langue preferee
                      </label>
                      <select
                        value={preferences.preferredLanguage}
                        onChange={handlePreferenceLanguageChange}
                        className="w-full rounded-xl border border-slate-300 px-4 py-3 text-slate-900 outline-none transition focus:border-blue-500"
                      >
                        <option value="fr">Francais</option>
                        <option value="en">English</option>
                      </select>
                    </div>
                    <label className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
                      <input
                        type="checkbox"
                        name="emailNotifications"
                        checked={preferences.emailNotifications}
                        onChange={handlePreferenceToggle}
                      />
                      <span className="text-sm text-slate-700">
                        Recevoir les notifications email
                      </span>
                    </label>
                    <label className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
                      <input
                        type="checkbox"
                        name="smsNotifications"
                        checked={preferences.smsNotifications}
                        onChange={handlePreferenceToggle}
                      />
                      <span className="text-sm text-slate-700">
                        Recevoir les notifications SMS
                      </span>
                    </label>
                    <button
                      onClick={handleSavePreferences}
                      disabled={savingPreferences}
                      className="rounded-xl bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:bg-slate-400"
                    >
                      {savingPreferences ? 'Sauvegarde...' : 'Enregistrer les preferences'}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
