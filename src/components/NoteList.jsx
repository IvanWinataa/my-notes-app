import React from "react";
import NoteItem from "./NoteItem";
import LoadingSpinner from "./Loader";

export default function NoteList({ notes, loading, onDelete, onToggleArchive, onOpen }) {
  if (loading) return <LoadingSpinner />;
  if (!notes || notes.length === 0) return <p>Tidak ada catatan</p>;
  return (
    <div className="note-list">
      {notes.map(n => (
<NoteItem
  key={n.id}
  note={n}
  onDelete={() => onDelete(n.id)}
  onToggleArchive={() => onToggleArchive(n.id, n.archived)}
  onOpen={() => onOpen(n.id)}
/>

      ))}
    </div>
  );
}
