import { useEffect, useState } from 'react';

const emptyNote = { title: '', content: '' };

function NoteForm({ onSave, editingNote, onCancelEdit }) {
  const [note, setNote] = useState(emptyNote);

  useEffect(() => {
    setNote(editingNote ? { title: editingNote.title, content: editingNote.content } : emptyNote);
  }, [editingNote]);

  const handleChange = (e) => {
    setNote({ ...note, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!note.title.trim()) return;
    onSave(note);
    setNote(emptyNote);
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <input
        type="text"
        name="title"
        placeholder="Title"
        value={note.title}
        onChange={handleChange}
        maxLength={100}
        required
      />
      <textarea
        name="content"
        placeholder="Write your note..."
        value={note.content}
        onChange={handleChange}
        rows={4}
        maxLength={5000}
      />
      <div className="note-form-actions">
        <button type="submit">{editingNote ? 'Update Note' : 'Add Note'}</button>
        {editingNote && (
          <button type="button" className="secondary" onClick={onCancelEdit}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default NoteForm;
