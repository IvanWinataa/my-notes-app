import React, { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    const token = localStorage.getItem("accessToken");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    return { token, user, isAuthenticated: !!token };
  });

  useEffect(() => {
    if (auth.token) {
      localStorage.setItem("accessToken", auth.token);
      localStorage.setItem("user", JSON.stringify(auth.user));
    } else {
      localStorage.removeItem("accessToken");
      localStorage.removeItem("user");
    }
  }, [auth]);

  const login = ({ token, user }) => {
    setAuth({ token, user, isAuthenticated: true });
  };

  const logout = () => {
    setAuth({ token: null, user: null, isAuthenticated: false });
  };

  return (
    <AuthContext.Provider value={{ ...auth, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
