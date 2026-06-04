import React, { useState, useContext } from "react";
import { registerUser } from "../services/api";
import { ThemeContext } from "../contexts/ThemeContext";
import { LocaleContext } from "../contexts/LocaleContext";

export default function RegisterForm({ onSwitchToLogin }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState(null);

  const { theme, toggleTheme } = useContext(ThemeContext);
  const { locale, toggleLocale, dictionary } = useContext(LocaleContext);

  const t = dictionary[locale];

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await registerUser({ name, email, password });
      setMsg(t.registerSuccess || "Pendaftaran berhasil!");
      setName("");
      setEmail("");
      setPassword("");
    } catch (err) {
      setMsg(err.message || t.registerFailed || "Pendaftaran gagal.");
    }
  };

  return (
    <div className={`register-page ${theme}`}>
      <div className="header-actions">
        <button onClick={toggleTheme}>
          {theme === "light" ? "🌙" : "☀️"}
        </button>
        <button onClick={toggleLocale}>
          {locale === "id" ? "EN" : "ID"}
        </button>
      </div>

      <form onSubmit={handleSubmit} className="register-form">
        <h3>{t.registerTitle || "Daftar Akun Baru"}</h3>
        {msg && <div>{msg}</div>}

        <input
          type="text"
          placeholder={t.name || "Nama"}
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder={t.password || "Kata Sandi"}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit">{t.register || "Daftar"}</button>

        <p className="switch-auth">
          {t.haveAccount || "Sudah punya akun?"}{" "}
          <button type="button" className="link-btn" onClick={onSwitchToLogin}>
            {t.loginHere || "Masuk di sini"}
          </button>
        </p>
      </form>
    </div>
  );
}
