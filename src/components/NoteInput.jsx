import React, { useState, useContext } from "react";
import { LocaleContext } from "../contexts/LocaleContext";

export default function NoteInput({ onAddNote }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const { locale, dictionary } = useContext(LocaleContext);
  const t = dictionary[locale];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim() || !body.trim()) return alert(t.requiredFields);
    onAddNote({ title, body });
    setTitle("");
    setBody("");
  };

  return (
    <form onSubmit={handleSubmit} className="note-input">
      <h3>{t.addNote}</h3>
      <input
        type="text"
        placeholder={t.noteTitle}
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder={t.noteBody}
        value={body}
        onChange={(e) => setBody(e.target.value)}
      ></textarea>
      <button type="submit">{t.save}</button>
    </form>
  );
}
