import React, { useState, useContext } from "react";
import { loginUser, getUserLogged } from "../services/api";
import { ThemeContext } from "../contexts/ThemeContext";
import { LocaleContext } from "../contexts/LocaleContext";
import { AuthContext } from "../contexts/AuthContext";

export default function LoginForm({ onSwitchToRegister }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState(null);

  const { theme, toggleTheme } = useContext(ThemeContext);
  const { locale, toggleLocale, dictionary } = useContext(LocaleContext);
  const { login } = useContext(AuthContext);

  const t = dictionary[locale];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMsg(null);

    try {
      const res = await loginUser({ email, password });
      const token = res.data.accessToken;

      // Ambil data user yang sedang login
      const userRes = await getUserLogged(token);

      // Simpan ke AuthContext
      login({ token, user: userRes.data });

      setMsg(t.loginSuccess || "Login berhasil!");
      setEmail("");
      setPassword("");
    } catch (err) {
      setMsg(err.message || t.loginFailed || "Login gagal.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`login-page ${theme}`}>
      <div className="header-actions">
        <button onClick={toggleTheme}>{theme === "light" ? "🌙" : "☀️"}</button>
        <button onClick={toggleLocale}>{locale === "id" ? "EN" : "ID"}</button>
      </div>

      <form onSubmit={handleSubmit} className="login-form">
        <h3>{t.title || "Masuk Aplikasi Catatan"}</h3>
        {msg && <div>{msg}</div>}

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

        <button type="submit" disabled={loading}>
          {loading ? t.loading : "Login"}
        </button>

        <p className="switch-auth">
          {t.noAccount || "Belum punya akun?"}{" "}
          <button type="button" className="link-btn" onClick={onSwitchToRegister}>
            {t.registerHere || "Daftar di sini"}
          </button>
        </p>
      </form>
    </div>
  );
}
