import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getNoteById } from "../services/api";

export default function NoteDetail({ token }) {
  const { id } = useParams();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchNote() {
      try {
        const data = await getNoteById(id, token);
        setNote(data.data);
      } catch (err) {
        setError("Gagal memuat catatan.");
      } finally {
        setLoading(false);
      }
    }
    fetchNote();
  }, [id, token]);

  if (loading) return <p>Memuat...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="note-detail">
      <Link to="/" className="back-button">← Kembali</Link>
      <h2>{note.title}</h2>
      <p>{note.body}</p>
      <small>Dibuat: {new Date(note.createdAt).toLocaleString()}</small>
    </div>
  );
}
