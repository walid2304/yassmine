const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/api';

type ApiOptions = RequestInit & {
  headers?: Record<string, string>;
};

type QueryParams = Record<string, string | number | boolean>;

const toQueryString = (filters: QueryParams = {}) =>
  new URLSearchParams(
    Object.entries(filters).reduce<Record<string, string>>((params, [key, value]) => {
      params[key] = String(value);
      return params;
    }, {})
  ).toString();

export const apiCall = async (endpoint: string, options: ApiOptions = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const token = typeof window !== 'undefined' ? localStorage.getItem('authToken') : null;

  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  if (token) {
    defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  const response = await fetch(url, {
    ...options,
    headers: { ...defaultHeaders, ...options.headers },
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  return response.json();
};

export const authApi = {
  login: (email: string, password: string) =>
    apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  register: (userData: Record<string, unknown>) =>
    apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    }),
  logout: () =>
    apiCall('/auth/logout', { method: 'POST' }),
  refreshToken: () =>
    apiCall('/auth/refresh', { method: 'POST' }),
  forgotPassword: (email: string) =>
    apiCall('/auth/forgot-password', {
      method: 'POST',
      body: JSON.stringify({ email }),
    }),
  resetPassword: (token: string, newPassword: string) =>
    apiCall('/auth/reset-password', {
      method: 'POST',
      body: JSON.stringify({ token, newPassword }),
    }),
  verifyEmail: (token: string) =>
    apiCall('/auth/verify-email', {
      method: 'POST',
      body: JSON.stringify({ token }),
    }),
};

export const transportApi = {
  getEstimate: (origin: string, destination: string, vehicleType: string, pickupTime: string) =>
    apiCall(`/transport/estimate?origin=${origin}&destination=${destination}&vehicleType=${vehicleType}&pickupTime=${pickupTime}`),
  createBooking: (bookingData: Record<string, unknown>) =>
    apiCall('/transport/booking', {
      method: 'POST',
      body: JSON.stringify(bookingData),
    }),
  getBooking: (bookingId: string | number) =>
    apiCall(`/transport/booking/${bookingId}`),
  cancelBooking: (bookingId: string | number) =>
    apiCall(`/transport/booking/${bookingId}/cancel`, { method: 'PUT' }),
};

export const rentalsApi = {
  getAvailableVehicles: (startDate: string, endDate: string, location: string) =>
    apiCall(`/rentals/vehicles?startDate=${startDate}&endDate=${endDate}&location=${location}`),
  createRental: (rentalData: Record<string, unknown>) =>
    apiCall('/rentals/booking', {
      method: 'POST',
      body: JSON.stringify(rentalData),
    }),
  getRental: (rentalId: string | number) =>
    apiCall(`/rentals/booking/${rentalId}`),
  cancelRental: (rentalId: string | number) =>
    apiCall(`/rentals/booking/${rentalId}/cancel`, { method: 'PUT' }),
};

export const paymentApi = {
  processPayment: (paymentData: Record<string, unknown>) =>
    apiCall('/payments/process', {
      method: 'POST',
      body: JSON.stringify(paymentData),
    }),
  getHistory: () =>
    apiCall('/payments/history'),
  refund: (paymentId: string | number) =>
    apiCall(`/payments/${paymentId}/refund`, {
      method: 'POST',
    }),
};

export const catalogApi = {
  getLocations: (filters: QueryParams = {}) =>
    apiCall(`/catalog?${toQueryString(filters)}`),
  getLocation: (locationId: string | number) =>
    apiCall(`/catalog/${locationId}`),
};

export const reviewsApi = {
  createReview: (reviewData: Record<string, unknown>) =>
    apiCall('/reviews', {
      method: 'POST',
      body: JSON.stringify(reviewData),
    }),
  getPlaceReviews: (placeId: string | number) =>
    apiCall(`/reviews/place/${placeId}`),
};

export const favoritesApi = {
  addFavorite: (placeId: string | number) =>
    apiCall('/favorites', {
      method: 'POST',
      body: JSON.stringify({ placeId }),
    }),
  removeFavorite: (placeId: string | number) =>
    apiCall(`/favorites/${placeId}`, { method: 'DELETE' }),
  getUserFavorites: () =>
    apiCall('/favorites'),
  isFavorite: (placeId: string | number) =>
    apiCall(`/favorites/${placeId}`),
};

export const usersApi = {
  getProfile: () =>
    apiCall('/users/profile'),
  updateProfile: (profileData: Record<string, unknown>) =>
    apiCall('/users/profile', {
      method: 'PUT',
      body: JSON.stringify(profileData),
    }),
  getBookings: () =>
    apiCall('/users/bookings'),
  getInvoices: () =>
    apiCall('/users/invoices'),
  getPreferences: () =>
    apiCall('/users/preferences'),
  updatePreferences: (preferencesData: Record<string, unknown>) =>
    apiCall('/users/preferences', {
      method: 'PUT',
      body: JSON.stringify(preferencesData),
    }),
  deleteAccount: () =>
    apiCall('/users/account', { method: 'DELETE' }),
};

export const supportApi = {
  createTicket: (ticketData: Record<string, unknown>) =>
    apiCall('/support/ticket', {
      method: 'POST',
      body: JSON.stringify(ticketData),
    }),
  getTickets: () =>
    apiCall('/support/tickets'),
  getFAQ: () =>
    apiCall('/support/faq'),
};

export const notificationsApi = {
  getNotifications: () =>
    apiCall('/notifications'),
  markAsRead: (notificationId: string | number) =>
    apiCall(`/notifications/${notificationId}/read`, { method: 'PUT' }),
};

export const adminApi = {
  getDashboard: () =>
    apiCall('/admin/dashboard'),
  getUsers: (page = 1) =>
    apiCall(`/admin/users?page=${page}`),
  getBookings: (page = 1) =>
    apiCall(`/admin/bookings?page=${page}`),
  getPayments: () =>
    apiCall('/admin/payments'),
  getSupportTickets: () =>
    apiCall('/admin/support/tickets'),
  getSecurityLogs: () =>
    apiCall('/admin/security/logs'),
  getUserAnalytics: () =>
    apiCall('/admin/analytics/users'),
};
