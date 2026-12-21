import { createContext, useContext, useEffect, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const res = await fetch('/api/users/me');
        setUser(res.ok ? await res.json() : null);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, []);

  const authenticate = async (url, body, fallback) => {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    const data = await res.json();

    if (!res.ok) throw new Error(data.message || fallback);
    setUser(data);
  };

  const login = (email, password) =>
    authenticate('/api/users/login', { email, password }, 'Login failed');

  const signup = (fields) =>
    authenticate('/api/users/signup', fields, 'Signup failed');

  const logout = async () => {
    await fetch('/api/users/logout', { method: 'POST' });
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
