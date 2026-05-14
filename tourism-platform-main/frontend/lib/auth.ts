export const isAuthenticated = () => {
  if (typeof window === 'undefined') return false;
  return !!localStorage.getItem('authToken');
};

export const getAuthToken = () => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('authToken');
};

export const setAuthToken = (token: string) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('authToken', token);
    window.dispatchEvent(new Event('auth-change'));
  }
};

export const clearAuthToken = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('authToken');
    window.dispatchEvent(new Event('auth-change'));
  }
};

export type UserData = {
  id?: string | number;
  email?: string;
  firstName?: string;
  lastName?: string;
  role?: string;
  [key: string]: unknown;
};

export const setUserData = (userData: UserData) => {
  if (typeof window !== 'undefined') {
    localStorage.setItem('userData', JSON.stringify(userData));
    window.dispatchEvent(new Event('auth-change'));
  }
};

export const getUserData = (): UserData | null => {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem('userData');
  return data ? JSON.parse(data) : null;
};

export const clearUserData = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('userData');
    window.dispatchEvent(new Event('auth-change'));
  }
};
