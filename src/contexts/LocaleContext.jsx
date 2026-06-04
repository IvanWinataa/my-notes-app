import React, { createContext, useState, useEffect } from "react";

export const LocaleContext = createContext();

export function LocaleProvider({ children }) {
  const [locale, setLocale] = useState(localStorage.getItem("locale") || "id");

  useEffect(() => {
    localStorage.setItem("locale", locale);
  }, [locale]);

  const toggleLocale = () => {
    setLocale((prev) => (prev === "id" ? "en" : "id"));
  };

  const dictionary = {
    id: {
      title: "Aplikasi Catatan Pribadi",
      logout: "Keluar",
      searchPlaceholder: "Cari catatan...",
      showArchived: "Tampilkan Arsip",
      showActive: "Tampilkan Catatan Aktif",
      archivedNotes: "Catatan Diarsipkan",
      activeNotes: "Tambah Catatan",
      loading: "Memuat...",

      addNote: "Tambah Catatan",
      noteTitle: "Judul catatan",
      noteBody: "Isi catatan...",
      save: "Simpan",
      requiredFields: "Judul dan isi wajib diisi!",

      createdAt: "Dibuat:",
      archive: "Arsipkan",
      unarchive: "Batal Arsip",
      delete: "Hapus",
      confirmDelete: "Yakin ingin menghapus catatan ini?",
      deleteFailed: "Gagal menghapus catatan:",
      archiveFailed: "Gagal mengubah status arsip:",

      loginTitle: "Masuk Aplikasi Catatan",
      loginSuccess: "Login berhasil!",
      loginFailed: "Login gagal.",
      registerTitle: "Daftar Akun Baru",
      registerSuccess: "Pendaftaran berhasil!",
      registerFailed: "Pendaftaran gagal.",
      name: "Nama",
      password: "Kata Sandi",
      haveAccount: "Sudah punya akun?",
      noAccount: "Belum punya akun?",
      loginHere: "Masuk di sini",
      registerHere: "Daftar di sini",
      register: "Daftar",
      login: "Login",
    },
    en: {
      title: "Personal Notes App",
      logout: "Logout",
      searchPlaceholder: "Search notes...",
      showArchived: "Show Archived Notes",
      showActive: "Show Active Notes",
      archivedNotes: "Archived Notes",
      activeNotes: "Add Note",
      loading: "Loading...",

      addNote: "Add Note",
      noteTitle: "Note title",
      noteBody: "Note content...",
      save: "Save",
      requiredFields: "Title and body are required!",

      createdAt: "Created:",
      archive: "Archive",
      unarchive: "Unarchive",
      delete: "Delete",
      confirmDelete: "Are you sure you want to delete this note?",
      deleteFailed: "Failed to delete note:",
      archiveFailed: "Failed to change archive status:",

      loginTitle: "Login to Notes App",
      loginSuccess: "Login successful!",
      loginFailed: "Login failed.",
      registerTitle: "Register New Account",
      registerSuccess: "Registration successful!",
      registerFailed: "Registration failed.",
      name: "Name",
      password: "Password",
      haveAccount: "Already have an account?",
      noAccount: "Don’t have an account?",
      loginHere: "Login here",
      registerHere: "Register here",
      register: "Register",
      login: "Login",
    },
  };

  return (
    <LocaleContext.Provider value={{ locale, toggleLocale, dictionary }}>
      {children}
    </LocaleContext.Provider>
  );
}
