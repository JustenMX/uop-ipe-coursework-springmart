/* eslint-disable react/prop-types */
import React, { createContext, useContext, useState, useEffect } from "react";

// Context for Authentication
const AuthContext = createContext();

// AuthProvider component to wrap around the app
export const AuthProvider = ({ children }) => {
  const [authState, setAuthState] = useState({
    token: null,
    userId: null,
    username: null,
  });

  // Load from localStorage on app start
  useEffect(() => {
    const token = localStorage.getItem("jwtToken");
    const userId = localStorage.getItem("userId");
    const username = localStorage.getItem("username");

    if (token && userId && username) {
      setAuthState({ token, userId, username });
    }
  }, []);

  const login = (token, userId, username) => {
    localStorage.setItem("jwtToken", token);
    localStorage.setItem("userId", userId);
    localStorage.setItem("username", username);

    setAuthState({ token, userId, username });
  };

  const logout = () => {
    localStorage.clear();
    setAuthState({ token: null, userId: null, username: null });
  };

  return (
    <AuthContext.Provider value={{ ...authState, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// custom hook to use the AuthContext
export const useAuth = () => useContext(AuthContext);
