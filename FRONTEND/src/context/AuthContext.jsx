import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { apiMe, apiLogout } from '../api/auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const token = localStorage.getItem('auth_token');
        if (!token) {
          setUser(null);
        } else {
          const data = await apiMe();
          if (active) {
            const userData = data.user || null;
            setUser(userData);
            // Cache user data in localStorage for immediate display on refresh
            if (userData) {
              localStorage.setItem('cached_user', JSON.stringify(userData));
            }
          }
        }
      } catch (_e) {
        setUser(null);
        localStorage.removeItem('cached_user');
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  // Custom setUser that also updates localStorage cache
  const updateUser = (userData) => {
    setUser(userData);
    if (userData) {
      localStorage.setItem('cached_user', JSON.stringify(userData));
    } else {
      localStorage.removeItem('cached_user');
    }
  };

  function logout() {
    apiLogout();
    setUser(null);
    localStorage.removeItem('cached_user');
  }

  const value = useMemo(() => ({ user, setUser: updateUser, loading, logout }), [user, loading]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}


