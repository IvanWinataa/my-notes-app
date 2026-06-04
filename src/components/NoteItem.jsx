import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { LocaleContext } from "../contexts/LocaleContext";

export default function NoteItem({ note, onDelete, onToggleArchive }) {
  const { locale, dictionary } = useContext(LocaleContext);
  const t = dictionary[locale];

  return (
    <div className="note-item">
      <Link to={`/note/${note.id}`} className="note-link">
        <h4>{note.title}</h4>
      </Link>

      <p>{note.body}</p>
      <small>
        {t.createdAt} {new Date(note.createdAt).toLocaleString()}
      </small>

      <div className="note-actions">
        <button onClick={() => onToggleArchive(note.id, note.archived)}>
          {note.archived ? t.unarchive : t.archive}
        </button>
        <button onClick={() => onDelete(note.id)}>{t.delete}</button>
      </div>
    </div>
  );
}
