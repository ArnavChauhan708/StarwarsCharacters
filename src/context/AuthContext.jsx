// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

const FAKE_USER = {
  username: "admin",
  password: "1234",
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [refreshTimer, setRefreshTimer] = useState(null);

  // Mock login
  const login = (username, password) => {
    if (username === FAKE_USER.username && password === FAKE_USER.password) {
      const fakeToken = generateToken(username);
      setUser({ username });
      setToken(fakeToken);
      localStorage.setItem("mock_token", fakeToken);
      scheduleTokenRefresh();
      return true;
    }
    return false;
  };

  // Mock logout
  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("mock_token");
    if (refreshTimer) clearTimeout(refreshTimer);
  };

  // Generate fake JWT
  const generateToken = (username) => {
    const fakePayload = btoa(
      JSON.stringify({ username, exp: Date.now() + 1000 * 60 * 5 }) // 5 min expiry
    );
    return `mock.${fakePayload}.token`;
  };

  // Decode mock JWT
  const decodeToken = (token) => {
    try {
      const payload = token.split(".")[1];
      return JSON.parse(atob(payload));
    } catch {
      return null;
    }
  };

  // Silent token refresh
  const scheduleTokenRefresh = () => {
    if (refreshTimer) clearTimeout(refreshTimer);
    const refreshDelay = 1000 * 60 * 4.5; // Refresh 30s before expiry
    const timer = setTimeout(() => {
      if (user) {
        console.log("🔄 Refreshing token...");
        const newToken = generateToken(user.username);
        setToken(newToken);
        localStorage.setItem("mock_token", newToken);
        scheduleTokenRefresh();
      }
    }, refreshDelay);
    setRefreshTimer(timer);
  };

  // Auto-login if token valid
  useEffect(() => {
    const savedToken = localStorage.getItem("mock_token");
    if (savedToken) {
      const decoded = decodeToken(savedToken);
      if (decoded && decoded.exp > Date.now()) {
        setUser({ username: decoded.username });
        setToken(savedToken);
        scheduleTokenRefresh();
      } else {
        localStorage.removeItem("mock_token");
      }
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
