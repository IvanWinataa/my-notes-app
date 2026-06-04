import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RegisterForm from "./components/RegisterForm";
import LoginForm from "./components/LoginForm";
import NotesPage from "./pages/NotesPage";
import NoteDetail from "./components/NoteDetail";
import { AuthProvider, AuthContext } from "./contexts/AuthContext";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [isRegister, setIsRegister] = useState(false);

  const handleLogin = (accessToken) => {
    localStorage.setItem("token", accessToken);
    setToken(accessToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  const toggleAuthPage = () => setIsRegister((prev) => !prev);

  return (
    <Router>
      <div className="app">
        {!token ? (
          isRegister ? (
            <RegisterForm onSwitchToLogin={toggleAuthPage} />
          ) : (
            <LoginForm
              onLoginSuccess={handleLogin}
              onSwitchToRegister={toggleAuthPage}
            />
          )
        ) : (
          <Routes>
            <Route
              path="/"
              element={<NotesPage token={token} onLogout={handleLogout} />}
            />
            <Route
              path="/note/:id"
              element={<NoteDetail token={token} />}
            />
          </Routes>
        )}
      </div>
    </Router>
  );
}

export default App;
