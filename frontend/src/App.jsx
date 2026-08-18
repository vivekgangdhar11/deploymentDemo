import { useEffect, useState } from 'react';
import NoteForm from './components/NoteForm.jsx';
import NoteList from './components/NoteList.jsx';
import * as api from './api.js';
import './App.css';

function App() {
  const [notes, setNotes] = useState([]);
  const [editingNote, setEditingNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadNotes = async () => {
    try {
      setLoading(true);
      const res = await api.fetchNotes();
      setNotes(res.data);
      setError('');
    } catch (err) {
      setError('Could not load notes. Is the backend running?');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadNotes();
  }, []);

  const handleSave = async (noteData) => {
    try {
      if (editingNote) {
        const res = await api.updateNote(editingNote._id, noteData);
        setNotes((prev) => prev.map((n) => (n._id === editingNote._id ? res.data : n)));
        setEditingNote(null);
      } else {
        const res = await api.createNote(noteData);
        setNotes((prev) => [res.data, ...prev]);
      }
      setError('');
    } catch (err) {
      setError('Could not save the note.');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.deleteNote(id);
      setNotes((prev) => prev.filter((n) => n._id !== id));
      if (editingNote && editingNote._id === id) setEditingNote(null);
    } catch (err) {
      setError('Could not delete the note.');
    }
  };

  return (
    <div className="app">
      <header>
        <h1>Notes</h1>
      </header>

      <main>
        <NoteForm onSave={handleSave} editingNote={editingNote} onCancelEdit={() => setEditingNote(null)} />

        {error && <p className="error-banner">{error}</p>}

        {loading ? (
          <p className="empty-state">Loading notes...</p>
        ) : (
          <NoteList notes={notes} onEdit={setEditingNote} onDelete={handleDelete} />
        )}
      </main>
    </div>
  );
}

export default App;
