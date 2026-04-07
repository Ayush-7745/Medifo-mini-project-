import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('medinfo_token') || null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check local storage for real session
    const storedUser = localStorage.getItem('medinfo_user');
    const storedToken = localStorage.getItem('medinfo_token');
    
    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      setToken(storedToken);
    }
    setLoading(false);
  }, []);

  const login = (userData, userToken) => {
    setUser(userData);
    setToken(userToken);
    localStorage.setItem('medinfo_user', JSON.stringify(userData));
    localStorage.setItem('medinfo_token', userToken);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('medinfo_user');
    localStorage.removeItem('medinfo_token');
    window.location.href = '/login'; // Force redirect to clear state
  };

  return (
    <AuthContext.Provider value={{ user, token, login, logout, isAuthenticated: !!token, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
