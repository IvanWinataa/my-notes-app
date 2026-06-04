import React, { useState, useEffect, useContext } from "react";
import {
  getAllNotes,
  getArchivedNotes,
  createNote,
  deleteNoteById,
  archiveNoteById,
  unarchiveNoteById,
} from "../services/api";
import NoteInput from "../components/NoteInput";
import NoteItem from "../components/NoteItem";
import Loader from "../components/Loader";
import { ThemeContext } from "../contexts/ThemeContext";
import { LocaleContext } from "../contexts/LocaleContext";

export default function NotesPage({ token, onLogout }) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [showArchived, setShowArchived] = useState(false);

  const { theme, toggleTheme } = useContext(ThemeContext);
  const { locale, toggleLocale, dictionary } = useContext(LocaleContext);
  const t = dictionary[locale];

  const fetchNotes = async () => {
    setLoading(true);
    try {
      let res;
      if (showArchived) {
        res = await getArchivedNotes(token);
      } else {
        res = await getAllNotes(token);
      }
      console.log("[fetchNotes]", res);
      setNotes(res.data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotes();
  }, [token, showArchived]); 

  const handleAddNote = async ({ title, body }) => {
    try {
      setLoading(true);
      await createNote({ title, body }, token);
      fetchNotes();
    } catch (err) {
      alert("Gagal menambah catatan: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Yakin ingin menghapus catatan ini?")) return;
    try {
      setLoading(true);
      await deleteNoteById(id, token);
      fetchNotes();
    } catch (err) {
      alert("Gagal menghapus catatan: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleToggleArchive = async (id, archived) => {
    console.log("[handleToggleArchive] called", { id, archived });
    try {
      setLoading(true);
      if (archived) {
        const res = await unarchiveNoteById(id, token);
        console.log("[unarchiveNoteById] response:", res);
      } else {
        const res = await archiveNoteById(id, token);
        console.log("[archiveNoteById] response:", res);
      }
      fetchNotes();
    } catch (err) {
      alert("Gagal mengubah status arsip: " + err.message);
    } finally {
      setLoading(false);
    }
  };

  const filteredNotes = notes.filter((note) => {
    const query = searchTerm.toLowerCase();
    return (
      note.title.toLowerCase().includes(query) ||
      note.body.toLowerCase().includes(query)
    );
  });

  return (
    <div className={`notes-page ${theme}`}>
      <header className="notes-header">
        <h2>{t.title}</h2>
        <div className="header-actions">
          <button onClick={toggleTheme}>
            {theme === "light" ? "🌙" : "☀️"}
          </button>
          <button onClick={toggleLocale}>
            {locale === "id" ? "EN" : "ID"}
          </button>
          <button onClick={onLogout}>{t.logout}</button>
        </div>
      </header>

      <div className="search-bar">
        <input
          type="text"
          placeholder={locale === "id" ? "Cari catatan..." : "Search notes..."}
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="filter-bar">
        <button
          onClick={() => setShowArchived((prev) => !prev)}
          className="toggle-archive-btn"
        >
          {showArchived
            ? locale === "id"
              ? "Tampilkan Catatan Aktif"
              : "Show Active Notes"
            : locale === "id"
            ? "Tampilkan Arsip"
            : "Show Archived Notes"}
        </button>
      </div>

      {!showArchived && <NoteInput onAddNote={handleAddNote} />}

      {loading && <Loader />}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <h3>
        {showArchived
          ? locale === "id"
            ? "Catatan Diarsipkan"
            : "Archived Notes"
          : t.addNote}
      </h3>

      {filteredNotes.length === 0 ? (
        <p>{t.noNotes}</p>
      ) : (
        <div className="notes-list">
          {filteredNotes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              onDelete={handleDelete}
              onToggleArchive={handleToggleArchive}
            />
          ))}
        </div>
      )}
    </div>
  );
}
