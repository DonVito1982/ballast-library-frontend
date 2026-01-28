import { getAuthToken, logout } from './api';

describe('API utilities', () => {
  describe('getAuthToken', () => {
    it('returns token from localStorage', () => {
      // Set up the mock to return a specific value
      localStorage.setItem('token', 'fake-token-123');
      
      const token = getAuthToken();
      expect(token).toBe('fake-token-123');
      expect(localStorage.getItem).toHaveBeenCalledWith('token');
    });
  });

  describe('logout', () => {
    it('removes token and user from localStorage', () => {
      logout();
      expect(localStorage.removeItem).toHaveBeenCalledWith('token');
      expect(localStorage.removeItem).toHaveBeenCalledWith('user');
    });
  });
});
