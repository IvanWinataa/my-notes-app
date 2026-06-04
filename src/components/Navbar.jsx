import React, { useContext } from "react";
import { AuthContext } from "../contexts/AuthContext";
import { ThemeContext } from "../contexts/ThemeContext";
import { LocaleContext } from "../contexts/LocaleContext";

export default function Navbar() {
  const { isAuthenticated, logout, user } = useContext(AuthContext);
  const { theme, toggleTheme } = useContext(ThemeContext);
  const { locale, setLocale } = useContext(LocaleContext);

  return (
    <nav style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
      <div>
        <strong>NotesApp</strong>
      </div>
      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        <button onClick={() => setLocale(locale === "id" ? "en" : "id")}>
          {locale === "id" ? "EN" : "ID"}
        </button>
        <button onClick={toggleTheme}>
          {theme === "light" ? "Dark" : "Light"}
        </button>
        {isAuthenticated ? (
          <>
            <span>Hi, {user?.name || user?.email}</span>
            <button onClick={logout}>Logout</button>
          </>
        ) : null}
      </div>
    </nav>
  );
}
