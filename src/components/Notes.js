// src/components/Notes.js
import React, { useState, useEffect } from "react";
import "./Dashboard.css";
import { FaStickyNote } from "react-icons/fa";
import { FiX } from "react-icons/fi";
import axios from "axios";
import { auth } from "./firebase";

const Notes = () => {
  const [notes, setNotes] = useState([]);
  const [noteTitle, setNoteTitle] = useState("");
  const [noteContent, setNoteContent] = useState("");
  const [previewNote, setPreviewNote] = useState(null);

  useEffect(() => {
    const fetchNotes = async () => {
      const user = auth.currentUser;
      if (!user) return;
      try {
        const res = await axios.get("http://localhost:5000/api/notes", {
          params: { userId: user.uid },
        });
        setNotes(res.data);
      } catch (err) {
        console.error("Error fetching notes:", err);
      }
    };
    fetchNotes();
  }, []);

  const handleAddNote = async () => {
    if (!noteTitle || !noteContent) return alert("Please enter both title and content");
    const user = auth.currentUser;
    if (!user) return alert("You must be logged in!");

    try {
      const res = await axios.post("http://localhost:5000/api/notes", {
        userId: user.uid,
        title: noteTitle,
        content: noteContent,
      });
      setNotes([...notes, res.data]);
      setNoteTitle("");
      setNoteContent("");
    } catch (err) {
      console.error("Error adding note:", err);
    }
  };

  const handleDeleteNote = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/notes/${id}`);
      setNotes(notes.filter((n) => n._id !== id));
    } catch (err) {
      console.error("Error deleting note:", err);
    }
  };

  return (
    <section className="content">
      <div className="section-header">
        <h2>My Notes</h2>
        <div className="note-inputs">
          <input
            type="text"
            placeholder="Note Title"
            value={noteTitle}
            onChange={(e) => setNoteTitle(e.target.value)}
          />
          <textarea
            placeholder="Write your note..."
            value={noteContent}
            onChange={(e) => setNoteContent(e.target.value)}
          />
          <button onClick={handleAddNote}>Add</button>
        </div>
      </div>

      <div className="note-list">
        {notes.length === 0 && <p>No notes yet 📝</p>}
        {notes.map((note) => (
          <div key={note._id} className="note-card">
            <FaStickyNote className="note-icon" />
            <h3>{note.title}</h3>
            <div className="note-actions">
              <button className="view-btn" onClick={() => setPreviewNote(note)}>View</button>
              <button className="delete-btn" onClick={() => handleDeleteNote(note._id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>

      {previewNote && (
        <div className="note-preview-overlay">
          <div className="note-preview">
            <button className="close-btn" onClick={() => setPreviewNote(null)}>
              <FiX />
            </button>
            <h2>{previewNote.title}</h2>
            <p>{previewNote.content}</p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Notes;
