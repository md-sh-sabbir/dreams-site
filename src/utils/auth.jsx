// utils/auth.js
// Authentication utility functions

export const isAuthenticated = () => {
  if (typeof window === 'undefined') return false;
  
  const authToken = document.cookie
    .split('; ')
    .find(row => row.startsWith('auth_token='))
    ?.split('=')[1];
  
  return !!authToken;
};

export const getUserEmail = () => {
  if (typeof window === 'undefined') return null;
  
  const userEmail = document.cookie
    .split('; ')
    .find(row => row.startsWith('user_email='))
    ?.split('=')[1];
  
  return userEmail || null;
};

export const logout = () => {
  // Clear cookies
  document.cookie = 'auth_token=; path=/; max-age=0';
  document.cookie = 'user_email=; path=/; max-age=0';
  
  // Redirect to login
  window.location.href = '/login';
};

export const requireAuth = (redirectTo = '/login') => {
  if (!isAuthenticated()) {
    if (typeof window !== 'undefined') {
      window.location.href = redirectTo;
    }
    return false;
  }
  return true;
};